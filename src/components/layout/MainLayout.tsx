import type { ReactNode } from "react";

type Props = {
    left: ReactNode;
    center: ReactNode;
    right: ReactNode;
};

export default function MainLayout({ left, center, right }: Props) {
    return(
        <div
            style={{
                display: "flex",
                height: "100vh"
            }}
        >
            {/* Left Panel */}
            <div
                style={{
                    width: "250px",
                    borderRight: "1px solid #ccc",
                    padding: "10px"
                }}
            >
                {left}
            </div>
            {/* Center Panel */}
            <div
                style={{
                    flex: 1,
                    padding: "10px",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {center}
                </div>
            {/* Right Panel */}
            <div
                style={{
                    width: "250px",
                    borderLeft: "1px solid #ccc",
                    padding: "10px"
                }}
            >
                {right}
            </div>   
        </div>
    );
}
