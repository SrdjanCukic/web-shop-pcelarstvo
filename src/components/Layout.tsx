import { ReactNode } from "react";

interface LayoutProps {
	children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
	return (
		<div
			className="flex flex-col relative min-h-screen w-full overflow-x-hidden
			bg-linear-to-b from-amber-50 via-yellow-50 to-white shadow-inner"
			style={{
				backgroundAttachment: "fixed",
			}}
		>
			{children}
		</div>
	);
}
