"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import MovieCard from "@/components/ui/MovieCard";
import axios from "axios";
import { useState , useEffect, } from "react";



interface movieType{
  adult: boolean 

backdrop_path: string
genre_ids: number[]
id: number
original_language: string
original_title: string
overview: string
popularity: number
poster_path: string
release_date: string
softcore: boolean
title: string
video:boolean
vote_average: number
vote_count: number
}

export default function Home() {
  const [movies, setMovies] = useState<movieType[]>([]);

  useEffect(()=>{
    axios.get("https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1" , {
    headers: {
      Authorization:"Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzg0YzJjOGRmMmJkZWI0MmJkOWU5NGUzZDY3ZTY1YiIsIm5iZiI6MTc4MDQ0NzIyNy41ODYsInN1YiI6IjZhMWY3N2ZiNWRmODRiZGZmODY3NWQ5YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.5Xrs9ql7R3h9MFqphjiwlHK57TVMe0VAc8Rc4LKHrbQ"
    
    },
    },
  )
 . then((response) => {
    setMovies(response.data.results);
  });
},[]);
 console.log(movies)
  return (
    
    <div className="flex justify-center flex-col items-center">

   
     <Carousel className="w-full ">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index: number) => (
          <CarouselItem key={index + Math.random()}>
            <div className="p-1">
              <Card>

                <CardContent className="flex aspect-square items-center justify-center p-6">


             <Image src={"/wicked.jpg"} width={1440} height={660} alt="Wicked image"/>
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
   <div className=" flex flex-wrap gap-12">
        {
    movies.length > 0 && movies.map((movie)=> {
      return <MovieCard
      key={movie.id}
      imageUrl={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
      title={movie.title}
      rating={movie.vote_average}
      ></MovieCard>

    })
   
   }


   </div>
      
    </div>
  );
}
