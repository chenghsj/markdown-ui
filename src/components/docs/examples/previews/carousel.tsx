import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Preview() {
  return (
    <Carousel className="w-full max-w-[240px]" opts={{ loop: true }}>
      <CarouselContent>
        {[1, 2, 3, 4, 5].map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex aspect-square items-center justify-center border text-3xl">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-4 flex justify-center gap-3">
        <CarouselPrevious
          className="static translate-y-0"
          style={{ width: 44, height: 44 }}
        />
        <CarouselNext
          className="static translate-y-0"
          style={{ width: 44, height: 44 }}
        />
      </div>
    </Carousel>
  );
}
