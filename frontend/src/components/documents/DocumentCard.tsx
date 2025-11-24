import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import type { Document } from "@/types";

interface Props {
  document: Document;
}

export const DocumentCard = ({ document }: Props) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Document:{document.id}</CardTitle>
        <CardTitle className="text-lg font-semibold">Code:{document.code}</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-end">
        <Button asChild>
          <Link to="/documents/$documentId" params={{ documentId: document.id.toString() }}>
            Revizyonları Gör
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};
