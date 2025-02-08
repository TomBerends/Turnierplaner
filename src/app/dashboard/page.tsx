import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function DashboardPage(){
    return (
        <ResizablePanelGroup direction="horizontal" className="w-full h-full"> 
            <ResizablePanel defaultSize={70}>
                <ResizablePanelGroup direction="vertical"> 
                    <ResizablePanel className="bg-emerald-300" defaultSize={75}></ResizablePanel>
                    <ResizableHandle/>
                    <ResizablePanel className="bg-emerald-200" defaultSize={25}></ResizablePanel>
                </ResizablePanelGroup> 
            </ResizablePanel>
            <ResizableHandle/>
            <ResizablePanel className="bg-emerald-100" defaultSize={30}></ResizablePanel>
        </ResizablePanelGroup>
    );
}