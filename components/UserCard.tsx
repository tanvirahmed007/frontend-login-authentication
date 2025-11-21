type UserCardProps = {
  name: string;
  image?: string;
  todaysMeal?: number;
};

export default function UserCard({ name, image, todaysMeal = 0 }: UserCardProps) {
  return (
    <div className="border p-4 rounded flex flex-col items-center gap-2">
      {image && <img src={image} className="w-16 h-16 rounded-full" />}
      <p className="font-semibold">{name}</p>
      <p>Today's Meal: {todaysMeal}</p>
    </div>
  );
}
