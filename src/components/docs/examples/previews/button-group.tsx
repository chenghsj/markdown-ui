import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function Preview() {
  const [page, setPage] = useState(2);
  return (
    <div className="grid gap-3">
      <ButtonGroup aria-label="Page navigation">
        <Button
          variant="outline"
          onClick={() => setPage(Math.max(1, page - 1))}
          disabled={page === 1}
        >
          Previous
        </Button>
        <Button variant="outline" onClick={() => setPage(page + 1)}>
          Next
        </Button>
      </ButtonGroup>
      <p role="status">Page {page}</p>
    </div>
  );
}
