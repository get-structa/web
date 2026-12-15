import Image from "next/image";
import { asset } from "@/lib/site";

/** A framed image with a numbered caption. Images are real captures or renders, never mock-ups. */
export function Figure(props: { src: string; width: number; height: number; alt: string; fig: string; caption: string; priority?: boolean }) {
  return (
    <figure className="figure">
      <div className="frame">
        <Image src={asset(props.src)} width={props.width} height={props.height} alt={props.alt} priority={props.priority} sizes="(max-width: 1240px) 100vw, 1200px" />
      </div>
      <figcaption>
        <span className="fig">Fig. {props.fig}</span>
        <span>{props.caption}</span>
      </figcaption>
    </figure>
  );
}
