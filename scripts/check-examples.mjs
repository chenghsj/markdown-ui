import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import ts from "typescript";

const { componentCatalog } = await import(
  `data:text/javascript;base64,${Buffer.from(ts.transpileModule(await readFile("src/lib/catalog.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText).toString("base64")}`
);

let documentCount = 0;
let exampleCount = 0;
for (const category of ["layout", "forms", "overlays", "extended"]) {
  const file = `src/components/docs/examples/${category}.tsx`;
  const source = ts.createSourceFile(
    file,
    await readFile(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const rawImports = new Map();
  for (const statement of source.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      statement.importClause?.name &&
      ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      rawImports.set(
        statement.importClause.name.text,
        statement.moduleSpecifier.text,
      );
    }
  }
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (!declaration.name.getText(source).endsWith("Examples")) continue;
      const map = ts.isSatisfiesExpression(declaration.initializer)
        ? declaration.initializer.expression
        : declaration.initializer;
      assert.ok(
        ts.isObjectLiteralExpression(map),
        `${file}: expected a document map.`,
      );
      for (const entry of map.properties) {
        assert.ok(
          ts.isPropertyAssignment(entry) &&
            ts.isObjectLiteralExpression(entry.initializer),
        );
        const slug = entry.name.getText(source);
        const properties = entry.initializer.properties;
        const examples = properties.find(
          (property) => property.name?.getText(source) === "examples",
        );
        assert.ok(
          examples &&
            ts.isPropertyAssignment(examples) &&
            ts.isArrayLiteralExpression(examples.initializer),
          `${slug}: missing examples array.`,
        );
        assert.ok(
          examples.initializer.elements.length > 0,
          `${slug}: examples must not be empty.`,
        );
        const ids = new Set();
        for (const example of examples.initializer.elements) {
          assert.ok(
            ts.isObjectLiteralExpression(example),
            `${slug}: expected an example record.`,
          );
          const fields = new Map(
            example.properties
              .filter(ts.isPropertyAssignment)
              .map((property) => [
                property.name.getText(source),
                property.initializer,
              ]),
          );
          const id = fields.get("id");
          assert.ok(
            id &&
              ts.isStringLiteral(id) &&
              /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id.text),
            `${slug}: invalid example id.`,
          );
          assert.ok(
            !ids.has(id.text),
            `${slug}: duplicate example id ${id.text}.`,
          );
          ids.add(id.text);
          const code = fields.get("code");
          assert.ok(
            code && ts.isIdentifier(code),
            `${slug}/${id.text}: source must use a raw import.`,
          );
          const path = rawImports.get(code.text);
          assert.ok(
            path?.endsWith(".tsx?raw"),
            `${slug}/${id.text}: missing raw preview source.`,
          );
          await readFile(resolve(dirname(file), path.slice(0, -4)), "utf8");
          exampleCount++;
        }
        documentCount++;
      }
    }
  }
}
assert.equal(
  documentCount,
  componentCatalog.length,
  "Every component document must be checked.",
);
console.log(
  `Example checks passed for ${documentCount} documents and ${exampleCount} named examples.`,
);
