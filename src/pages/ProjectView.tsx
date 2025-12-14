import { useState } from "react";
import type { Phase, ProcessedLog, RawLog } from "../types/BaseTypes";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { TabPanel } from "../components/TabPanel";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import { useNavigate, useParams } from "react-router-dom";

interface ProjectViewProps {
  processedLogs: ProcessedLog[];
  rawLogs: RawLog[];
}

export default function ProjectView({
  processedLogs,
  rawLogs,
}: ProjectViewProps) {
  const navigate = useNavigate();

  const { projectName } = useParams();

  const phases: Phase[] = ["SALES", "INTEGRATION", "LIVE", "SUPPORT"];
  const [tab, setTab] = useState(0);

  const relatedProcessed = processedLogs.filter(
    (p) => p.projectName === projectName
  );

  const relatedRaw = rawLogs.filter(
    (r) => `${r.merchant} ${r.country}` === projectName
  );

  return (
    <div className="min-h-screen bg-indigo-50 p-6">
      <button
        onClick={() => navigate(-1)}
        className="text-indigo-600 font-medium mb-4 cursor-pointer"
      >
        ← Back to projects
      </button>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Project: {projectName}
      </Typography>

      <Typography variant="h6" gutterBottom>
        Evidence (original snippets)
      </Typography>

      {relatedRaw.length === 0 && (
        <Typography color="text.secondary">No snippets available.</Typography>
      )}

      {relatedRaw.map((r, idx) => (
        <Card key={idx} sx={{ mb: 2, backgroundColor: "#f9fafb" }}>
          <CardContent>
            <div className="flex-1 gap-1 mb-1">
              <Chip size="small" label={r.source} />
              <Chip size="small" label={r.date} />
            </div>
            <Typography variant="body2">{r.snippet}</Typography>
          </CardContent>
        </Card>
      ))}

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        textColor="primary"
        indicatorColor="primary"
      >
        {phases.map((phase) => (
          <Tab key={phase} label={phase} />
        ))}
      </Tabs>

      {phases.map((phase, index) => (
        <TabPanel key={phase} value={tab} index={index}>
          <Typography variant="h6" gutterBottom>
            Processed information
          </Typography>

          {relatedProcessed.filter((p) => p.phase === phase).length === 0 && (
            <Typography color="text.secondary">
              There is no processed information for this phase.
            </Typography>
          )}

          {relatedProcessed
            .filter((p) => p.phase === phase)
            .map((p, idx) => (
              <Card key={idx} sx={{ mb: 2 }}>
                <CardContent>
                  {p.payments && (
                    <Typography>
                      <b>Payments:</b> {p.payments}
                    </Typography>
                  )}
                  {p.technical && (
                    <Typography>
                      <b>Technical:</b> {p.technical}
                    </Typography>
                  )}
                  {p.risk && (
                    <Typography>
                      <b>Risk:</b> {p.risk}
                    </Typography>
                  )}
                  {p.legal && (
                    <Typography>
                      <b>Legal:</b> {p.legal}
                    </Typography>
                  )}
                  {p.commercial && (
                    <Typography>
                      <b>Commercial:</b> {p.commercial}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            ))}
          <Divider sx={{ my: 3 }} />
        </TabPanel>
      ))}
    </div>
  );
}
