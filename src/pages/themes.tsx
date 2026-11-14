import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { CodeBlock } from "@/components/docs/code-block";
import { useTheme } from "@/components/docs/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  paletteCss,
  themePalettes,
  type Appearance,
} from "@/lib/theme-palettes";

function ProjectPreview() {
  const [name, setName] = useState("Field notes");
  const [enabled, setEnabled] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [dailyLimit, setDailyLimit] = useState([40]);
  const [saved, setSaved] = useState("");

  return (
    <form
      className="theme-preview"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(
          `Saved ${name.trim()}. Project ${enabled ? "enabled" : "paused"}, notifications ${notifications ? "on" : "off"}, daily limit ${dailyLimit[0]}.`,
        );
      }}
    >
      <div className="theme-preview-heading">
        <h3>Project settings</h3>
        <Badge variant={enabled ? "default" : "secondary"}>
          {enabled ? "Active" : "Paused"}
        </Badge>
      </div>
      <div className="theme-field">
        <label htmlFor="preview-project-name">Project name</label>
        <Input
          id="preview-project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          pattern={".*\\S.*"}
          maxLength={60}
        />
      </div>
      <div className="theme-setting">
        <label htmlFor="preview-enabled">Enable project</label>
        <Switch
          id="preview-enabled"
          checked={enabled}
          onCheckedChange={setEnabled}
        />
      </div>
      <div className="theme-setting">
        <label htmlFor="preview-notifications">Email notifications</label>
        <Checkbox
          id="preview-notifications"
          checked={notifications}
          onCheckedChange={(value) => setNotifications(value === true)}
        />
      </div>
      <div className="theme-field">
        <label id="preview-limit-label">
          Daily limit <span>{dailyLimit[0]}</span>
        </label>
        <Slider
          aria-labelledby="preview-limit-label"
          value={dailyLimit}
          onValueChange={setDailyLimit}
          min={10}
          max={100}
          step={10}
        />
      </div>
      <div className="theme-preview-actions">
        <Button type="submit">Save changes</Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setName("Field notes");
            setEnabled(true);
            setNotifications(false);
            setDailyLimit([40]);
            setSaved("Preview settings reset.");
          }}
        >
          Reset
        </Button>
      </div>
      <p className="theme-preview-status" role="status">
        {saved || "Try the controls. Changes stay in this preview."}
      </p>
    </form>
  );
}

export default function ThemesPage() {
  const { palette, appearance, setPalette, setAppearance } = useTheme();
  return (
    <div className="article-layout themes-layout">
      <main id="main" className="docs-article">
        <div className="docs-breadcrumb">
          <Link to="/docs/installation">Docs</Link>
          <span>/</span>
          <span>Themes</span>
        </div>
        <div className="article-heading">
          <h1>Themes</h1>
          <p>
            Find your palette. Try it across the docs, then copy the CSS into
            your own project.
          </p>
        </div>
        <section className="docs-section" aria-labelledby="choose-palette">
          <h2 id="choose-palette">Choose a palette</h2>
          <fieldset className="palette-fieldset">
            <legend className="sr-only">Color palette</legend>
            <div className="palette-grid">
              {themePalettes.map((option) => {
                const selected = palette.id === option.id;
                const colors = option[appearance];
                return (
                  <label className="palette-option" key={option.id}>
                    <input
                      className="palette-radio"
                      type="radio"
                      name="palette"
                      value={option.id}
                      checked={selected}
                      onChange={() => setPalette(option)}
                    />
                    <span className="palette-card">
                      <span className="palette-swatches" aria-hidden="true">
                        {[
                          colors["--background"],
                          colors["--secondary"],
                          colors["--markdown-dim"],
                          colors["--markdown-soft"],
                          colors["--markdown-primary"],
                        ].map((color, index) => (
                          <span
                            key={index}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </span>
                      <span className="palette-name">
                        {option.name}
                        {selected && <Check size={16} aria-hidden="true" />}
                      </span>
                      <span className="palette-description">
                        {option.description}
                      </span>
                      <span className="sr-only">
                        {selected ? "Selected" : ""}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </section>
        <section className="docs-section" aria-labelledby="live-preview">
          <div className="theme-section-heading">
            <h2 id="live-preview">Live preview</h2>
            <fieldset className="appearance-control">
              <legend className="sr-only">Appearance</legend>
              {(["light", "dark"] satisfies Appearance[]).map((mode) => (
                <label key={mode}>
                  <input
                    type="radio"
                    name="appearance"
                    checked={appearance === mode}
                    onChange={() => setAppearance(mode)}
                  />
                  <span>{mode === "light" ? "Light" : "Dark"}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <p className="section-note">
            {palette.name} · {appearance === "light" ? "Light" : "Dark"}. Your
            palette and appearance are saved in this browser when storage is
            available.
          </p>
          <ProjectPreview />
        </section>
        <section className="docs-section" aria-labelledby="use-theme">
          <h2 id="use-theme">Use this theme</h2>
          <p>
            <Link to="/docs/installation">Install Markdown UI</Link>, then add
            this CSS after the shared theme stylesheet. It includes both
            appearances. Add <code>data-markdown-ui</code> to your
            <code> html</code> element and toggle its <code>dark</code> class to
            switch between them.
          </p>
          <CodeBlock key={palette.id} code={paletteCss(palette)} />
        </section>
        <footer className="docs-footer">
          Markdown UI is available under the MIT License.
        </footer>
      </main>
    </div>
  );
}
