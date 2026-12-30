import React from 'react';
import LocalStudioMedia from '@/components/admin/brand/LocalStudioMedia';
import LocalStudioSvg from '@/components/admin/brand/LocalStudioSvg';
import LocalStudioBrief from '@/components/admin/brand/LocalStudioBrief';
import LocalStudioInspector from '@/components/admin/brand/LocalStudioInspector';
import EngineeringCapabilityPanel from '@/components/admin/brand/EngineeringCapabilityPanel';
export default function AdminDesignStudio(){
 return <div className="space-y-5 p-4 md:p-8 text-white max-w-6xl mx-auto">
 <header className="space-y-3"><p className="text-cyan text-xs uppercase tracking-widest">MLŽIDLA · interní studio · pracovní režim</p><h1 className="text-3xl md:text-5xl font-light">Inženýrské AI Studio</h1><p className="text-white/70 max-w-2xl">Tvorba produktových podkladů, technická příprava a filmový motion. Lokální výstupy nevstupují automaticky do katalogu, zákaznických poptávek ani komunikace.</p><a className="inline-flex rounded-lg border border-cyan/40 px-4 py-3 text-cyan" href="https://app.base44.com/apps/6b357395c65d7b0fbf5aca80/editor/preview" target="_blank" rel="noopener noreferrer">Otevřít samostatné chráněné 3D & Workspace studio ↗</a></header>
 <EngineeringCapabilityPanel/><LocalStudioInspector/><LocalStudioMedia/><LocalStudioSvg/><LocalStudioBrief/>
 <footer className="text-sm text-white/60">AI výstupy: pouze s ověřeným MASTER a ruční kontrolou. žádné automatické volání modelů, nahrávání souborů ani odesílání e-mailů.</footer></div>;
}