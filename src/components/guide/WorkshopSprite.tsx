import styles from "./ReliabilityFigures.module.css";

export type MachineState = "fault" | "repair" | "start" | "running";

export function PackagingMachine({state}:{state:MachineState}) {
  const operating=state==="start"||state==="running";
  const repairing=state==="repair";
  return <svg className={styles.factory} viewBox="0 0 48 48" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
    <g fill="var(--factory-slate)">
      <path d="M2 33h43v2h2v5h-2v2h-4v4h-3v-4H11v4H8v-4H3v-2H1v-5h1z"/>
      <path d="M6 33V14h2v-3h23v2h3v13h-5v-6H16v13zM7 10V6h2V4h8v2h2v6h-2v3H9v-2H7z"/>
      <path d="M18 20h4v9h-4zM29 24h5v6h-5zM11 38h30v1H11z"/>
    </g>
    <g fill="var(--factory-paper)">
      <path d="M4 35h40v2H4zM9 13h20v1H9zM8 17h7v8H8zM10 5h6v2h2v4h-2v2h-6v-2H8V7h2z"/>
      <path d="M4 39h2v1H4zM9 39h2v1H9zM15 39h2v1h-2zM21 39h2v1h-2zM27 39h2v1h-2zM33 39h2v1h-2zM39 39h2v1h-2z"/>
      <path d="M19 16h4v1h-4zM24 16h4v1h-4zM29 16h2v1h-2zM8 44h3v1H8zM38 44h3v1h-3z"/>
    </g>
    <g fill={operating?"var(--factory-green)":"var(--factory-rust)"}>
      <path d="M9 18h5v4H9zM9 26h5v6H9zM19 21h2v7h-2z"/>
      <path d="M31 18h2v2h-2zM38 4h3v1h2v3h-2v1h-3V8h-1V5h1z"/>
    </g>
    <path fill="var(--factory-slate)" d="M12 8h3v2h-3zM9 23h4v1H9zM40 9h1v4h-1zM9 27h4v1H9zM9 30h4v1H9z"/>
    <g transform={`translate(${operating?(state==="start"?29:34):22} 27)`}>
      <path fill="var(--factory-slate)" d="M0 0h8v8H0z"/>
      <path fill="var(--factory-mustard)" d="M1 1h6v6H1z"/>
      <path fill="var(--factory-paper)" d="M4 1h1v3H4zM2 6h4v1H2z"/>
    </g>
    {operating && <path fill="var(--factory-green)" d="M34 21h7v1h-7zM39 19h6v1h-6zM36 25h3v1h-3z"/>}
    {!operating && <path fill="var(--factory-rust)" d="M24 21h1v2h-1zM22 24h2v1h-2zM26 24h2v1h-2z"/>}
    {repairing && <g>
      <path fill="var(--factory-rust)" d="M26 2h11v11H26z"/>
      <path fill="var(--factory-paper)" d="M28 4h2v1h1v2h1V5h1V4h2v2h-1v1h-1v1h1v1h1v2h-2v-1h-1V8h-1v2h-1v1h-2V9h1V8h1V7h-1V6h-1z"/>
      <path fill="var(--factory-slate)" d="M6 24h5v1H6zM5 25h2v7H5zM16 14h5v2h2v4h-3v4h3v7h-1v7h-1v6h-4v-5h-1v5h-4v-6h1v-9h-2v-2h3v-4h2z"/>
      <path fill="var(--factory-mustard)" d="M16 14h5v2h2v2h-9v-2h2zM15 25h6v2h-6z"/>
      <path fill="var(--factory-paper)" d="M17 18h3v4h-3zM11 27h3v2h-3zM10 25h1v4h-1zM8 25h2v1H8z"/>
      <path fill="var(--factory-green)" d="M15 28h6v5h-6zM15 34h4v3h-4z"/>
      <path fill="var(--factory-mustard)" d="M22 29h2v-2h2v-2h2v-2h-1v-2h2v2h2v-2h2v4h-2v2h-3v2h-2v2h-4z"/>
    </g>}
  </svg>;
}
