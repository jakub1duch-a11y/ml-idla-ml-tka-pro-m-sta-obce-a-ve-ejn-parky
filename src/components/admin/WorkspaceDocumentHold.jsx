import React from 'react';

export default function WorkspaceDocumentHold({ label, className = '' }) {
  return (
    <span role="status" className={'inline-flex min-h-9 items-center rounded-md border border-current/20 px-2.5 py-1 text-[11px] leading-5 opacity-80 ' + className}>
      {label} · HOLD – otevřete dokument v oprávněném interním Workspace.
    </span>
  );
}
