import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { matchList } from "./sample_carpool_data";

export default function MatchReview() {
  const [index, setIndex] = useState(0);
  const match = matchList[index];

  const next = () => setIndex((i) => i + 1);

  if (!match) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-black">
        <div className="flex h-[28rem] w-80 flex-col items-center justify-center border border-gray-200 bg-white p-6 text-center">
          <p className="text-lg font-bold">No more matches</p>
          <button
            onClick={() => setIndex(0)}
            className="mt-4 rounded-full border border-gray-300 bg-white px-4 py-1 text-sm"
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 text-black">
      <div className="flex h-[28rem] w-80 flex-col justify-between border border-gray-200 bg-white p-6">
        <div>
          <h2 className="text-3xl font-bold">
            {match.firstName} {match.lastName}
          </h2>
          <p className="mt-1 text-base">Works at {match.employer}</p>

          <div className="mt-8 space-y-6 text-base">
            <div>
              <p className="font-semibold">Start</p>
              <p>{match.startLocation}</p>
              <p className="text-sm">{match.startDistanceDelta} mi from your start</p>
            </div>
            <div>
              <p className="font-semibold">End</p>
              <p>{match.endLocation}</p>
              <p className="text-sm">{match.endDistanceDelta} mi from your end</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-10">
          <button
            onClick={next}
            aria-label="Reject match"
            className="flex h-20 w-20 items-center justify-center rounded-full border border-gray-300 bg-white"
          >
            <ThumbsDown size={32} />
          </button>
          <button
            onClick={next}
            aria-label="Approve match"
            className="flex h-20 w-20 items-center justify-center rounded-full border border-gray-300 bg-white"
          >
            <ThumbsUp size={32} />
          </button>
        </div>
      </div>
    </div>
  );
}
