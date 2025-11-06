import { StartupCardType } from "@/app/types";
import { formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Link from "next/link";

const StartupCard = ({ post }: { post: StartupCardType }) => {
  const {
    title,
    description,
    imageUrl,
    author: { _id, name },
    views,
    votes,
    category,
    createdAt,
  } = post;


  return (
    <li className="startup-card group">
      <div className="flex-between">
        <p className="startup-card_date ">{formatDate(createdAt)}</p>
        <div className="flex gap-1.5">
          <EyeIcon className="size-5 text-gray-500" />
          <span className="text-16-medium">{views}</span>
        </div>
      </div>

      <div className="flex-between mt-5 gap-5">
        <div className="flex-1">
          <Link href={`/user/${_id}`}> 
            <p className="text-16-medium line-clamp-1">
              {name || "Unknown Author"}
            </p>
          </Link>
        </div>
      </div>
    </li>
  );
};

export default StartupCard;
