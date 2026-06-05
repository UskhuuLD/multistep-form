import Image from "next/image";
import { Card, CardContent } from "./card";
import { Star } from "lucide-react";
interface testObjectType {
    name: string,
    age: number
}
interface propsType {
    rating:number,
    imageUrl: string,
    title: string
}

const MovieCard = ({ imageUrl , rating, title}: propsType) => {
  return (
    <Card className="w-[230px]">
      <CardContent>
           <Image
      src={imageUrl}
      alt={title}
      width={230}
      height={340}
    />
        <p className="flex gap-1 items-center">
            <Star fill="yellow" stroke="yellow"/>
            <span> {rating}</span>
        </p>
        <p>{title}</p>
      </CardContent>
    </Card>
  );
};

export default MovieCard;