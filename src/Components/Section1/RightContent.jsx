import RightCard from "./RightCard";

const RightContent = (props) => {
  const { users } = props;
  console.log(users);
  return (
    <>
      <div id={"right"} className="h-full  w-2/3 p-4 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl">
        {users.map((elem, index) => {
          return (
            <div key={index}>
              <RightCard img={elem.img} tags={elem.tag} />;
            </div>
          );
        })}
      </div>
    </>
  );
};

export default RightContent;
