import Image from "next/image";
import { Card , CardContent} from "./card";

const MovieCard = () => {
    return
    <Card>
        <CardContent>
    <Image src={"/santa.jpg"} alt="card-image" width={229.73} height={340}/>
        </CardContent>


    </Card>



    
}
export default MovieCard ;