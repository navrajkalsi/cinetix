import { Spinner2 } from "./ui/spinner2";

interface Props {
  content?: string;
}

export default function LoadScreen({ content }: Props) {
  return (
    <div className="fixed top-0 left-0 size-full flex justify-center items-center bg-background/25 backdrop-blur-lg z-40 pointer-events-none text-xl gap-3">
      {content && <span>{content}</span>}
      <Spinner2 className="size-8" />
    </div>
  );
}
