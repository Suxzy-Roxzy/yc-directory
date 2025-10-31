import { StartupCardType } from "@/app/types";



const StartupCard = ({ post }: { post: StartupCardType }) => {
  return (
    <li className="startup_card group">
      <div className="flex-between">
        <p className="startup_card_date">{post.formatDate}</p>
      </div>
    </li>
  );
};

export default StartupCard;
