var e=`import { Container, Grid, Inline, Stack } from "@/components/ui/layout";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LayoutDemo() {
  return (
    <Container>
      <Stack asChild><section>
        <Inline>
          <strong>Greenhouse</strong>
          <Badge>3 beds</Badge>
        </Inline>
        <Grid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 3, md: 4 }}>
          {["Mint", "Basil", "Thyme"].map((plant, index) => (
            <Card key={plant} className="p-4">
              <Stack gap={2}>
                <CardTitle>{plant}</CardTitle>
                <span>{[72, 58, 41][index]}% moisture</span>
              </Stack>
            </Card>
          ))}
        </Grid>
      </section></Stack>
    </Container>
  );
}
`;export{e as default};