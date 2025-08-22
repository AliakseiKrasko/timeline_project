import React from "react";
import "../../styles/main.scss";

interface TimelineEvent {
    year: number;
    text: string;
}

interface TimelineItem {
    range: string;
    events: TimelineEvent[];
}

interface CircleProps {
    items: TimelineItem[];
    activeIndex: number;
    setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
    size?: number;
}

const Circle: React.FC<CircleProps> = ({
                                           items,
                                           activeIndex,
                                           setActiveIndex,
                                           size = 600,
                                       }) => {
    const radius = size / 2

    return (
        <div className="circle" style={{ width: size, height: size }}>
            {items.map((item, index) => {
                const angle = (index / items.length) * 2 * Math.PI;
                const x = radius * Math.cos(angle) + size / 2;
                const y = radius * Math.sin(angle) + size / 2;

                return (
                    <div
                        key={index}
                        className={`circle__point ${activeIndex === index ? "active" : ""}`}
                        style={{
                            left: `${x}px`,
                            top: `${y}px`,
                            width: activeIndex === index ? "56px" : "8px",
                            height: activeIndex === index ? "56px" : "8px",
                            transform: "translate(-50%, -50%)",
                        }}
                        onClick={() => setActiveIndex(index)}
                    >
                        {activeIndex === index && (
                            <>
                                <span>{item.range}</span>
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default Circle;
