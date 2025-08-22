import { useState } from "react";
import Slider from "./Slider";
import { timelineData } from "../../data/timeline";
import Circle from "./Circle";

export const Timeline = () => {
    const [activeIndex, setActiveIndex] = useState(0);


    const firstRange = timelineData[0].range;
    const lastRange = timelineData[timelineData.length - 1].range;

    return (
        <div className="timeline">

            <h2 className="timeline__title">Исторические даты</h2>


            <Circle
                items={timelineData}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
            />


            <div className="timeline__years">
                <span className="timeline__year timeline__year--left">{firstRange}</span>
                <span className="timeline__year timeline__year--right">{lastRange}</span>
            </div>


            <Slider events={timelineData[activeIndex].events} />
        </div>
    );
};
