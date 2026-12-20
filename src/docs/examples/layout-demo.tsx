import { Container, Grid, Inline, Stack } from "@/components/ui/layout";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LayoutDemo() {
  return (
    <Container>
      <Stack>
        <Inline>
          <strong>Greenhouse</strong>
          <Badge>3 beds</Badge>
        </Inline>
        <Grid gap={3}>
          {["Mint", "Basil", "Thyme"].map((plant, index) => (
            <Card key={plant} className="p-4">
              <Stack gap={2}>
                <CardTitle>{plant}</CardTitle>
                <span>{[72, 58, 41][index]}% moisture</span>
              </Stack>
            </Card>
          ))}
        </Grid>
      </Stack>
    </Container>
  );
}
