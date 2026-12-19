import { Fragment } from "react";
import type { DiagramData, DiagramNode } from "@/data/projects";

function Box({ node }: { node: DiagramNode }) {
  return (
    <div className="dg-col">
      <div className={node.tone ? `node ${node.tone}` : "node"}>
        {node.name}
        <small>{node.detail}</small>
      </div>
    </div>
  );
}

export function Diagram({ data }: { data: DiagramData }) {
  return (
    <div className="diagram" aria-hidden="true">
      <div className="dg-label">{data.label}</div>
      <div className="dg-row">
        {data.flow.map((node, index) => (
          <Fragment key={node.name}>
            {index > 0 && <div className="dg-arrow">→</div>}
            <Box node={node} />
          </Fragment>
        ))}
      </div>
      {data.results && (
        <div className="dg-row" style={{ marginTop: 6 }}>
          {data.results.map((node) => (
            <Box key={node.name} node={node} />
          ))}
        </div>
      )}
      <div className="dg-foot">
        <span>{data.footer.label}</span>
        <b>{data.footer.value}</b>
      </div>
    </div>
  );
}
