import working from "../../assets/working2.jpg";
import RightCartContent from "./RightCartContent";

const RightCard = (props) => {
  return (
    <>
      <div className="h-full bg-red-500 w-80 rounded-4xl overflow-hidden relative shrink-0">
        <img
          src={props.img}
          alt="working-women"
          className="h-full object-cover w-full"
        />

        <RightCartContent tags={props.tags} />
      </div>
    </>
  );
};

export default RightCard;
