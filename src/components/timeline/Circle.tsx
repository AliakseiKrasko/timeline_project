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
                                           size = 300,
                                       }) => {
    const radius = size / 2 - 30;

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
                            width: "40px",
                            height: "40px",
                            transform: "translate(-50%, -50%)",
                        }}
                        onClick={() => setActiveIndex(index)}
                    >
                        {item.range}
                    </div>
                );
            })}
        </div>
    );
};

export default Circle;
