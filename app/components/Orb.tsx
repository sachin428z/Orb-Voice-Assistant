const shape1 = "M 100 600 q 0 -500, 500 -500 t 500 500 t -500 500 T 100 600 z";
const shape2 = "M 100 600 q -50 -400, 500 -500 t 450 550 t -500 500 T 100 600 z";
const shape3 = "M 100 600 q 0 -400, 500 -500 t 400 500 t -500 500 T 100 600 z";
const shape4 = "M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z";
const shape5 = "M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z";
const shape6 = "M 100 600 q 100 -600, 500 -500 t 400 500 t -500 500 T 100 600 z";

type OrbProps = {
  isListening: boolean;
  className?: string;
};

export function Orb({ isListening, className = "" }: OrbProps) {
  const animKey = isListening ? "listening" : "idle";
  const dur1 = isListening ? "2.5s" : "5s";
  const dur2 = isListening ? "3.5s" : "7s";
  const dur3 = isListening ? "3s" : "6s";
  const dur4 = isListening ? "5s" : "10s";

  return (
    <div className={`blobs-container ${isListening ? "listening" : ""} ${className} flex-shrink-0`}>
      <div className="blobs">
        <svg viewBox="0 0 1200 1200">
          <defs>
            <filter id="blur-1" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="35" />
            </filter>
            <filter id="blur-2" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="25" />
            </filter>
            <filter id="blur-3" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="15" />
            </filter>
            <filter id="blur-4" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="120" />
            </filter>
          </defs>

          {/* Blob 1 */}
          <g className="blob blob-1">
            <path d={shape1} filter="url(#blur-1)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur1}
                repeatCount="indefinite"
                values={`${shape1}; ${shape2}; ${shape3}; ${shape4}; ${shape1}`}
              />
            </path>
          </g>

          {/* Blob 2 */}
          <g className="blob blob-2">
            <path d={shape3} filter="url(#blur-2)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur2}
                repeatCount="indefinite"
                values={`${shape3}; ${shape5}; ${shape2}; ${shape6}; ${shape3}`}
              />
            </path>
          </g>

          {/* Blob 3 */}
          <g className="blob blob-3">
            <path d={shape2} filter="url(#blur-3)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur3}
                repeatCount="indefinite"
                values={`${shape2}; ${shape4}; ${shape6}; ${shape3}; ${shape2}`}
              />
            </path>
          </g>

          {/* Blob 4 */}
          <g className="blob blob-4">
            <path d={shape4} filter="url(#blur-4)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur4}
                repeatCount="indefinite"
                values={`${shape4}; ${shape6}; ${shape2}; ${shape5}; ${shape4}`}
              />
            </path>
          </g>

          {/* Alternate Blobs for depth */}
          {/* Blob 1 Alt */}
          <g className="blob blob-1 alt">
            <path d={shape1} filter="url(#blur-1)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur1}
                repeatCount="indefinite"
                values={`${shape1}; ${shape4}; ${shape3}; ${shape2}; ${shape1}`}
              />
            </path>
          </g>

          {/* Blob 2 Alt */}
          <g className="blob blob-2 alt">
            <path d={shape3} filter="url(#blur-2)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur2}
                repeatCount="indefinite"
                values={`${shape3}; ${shape6}; ${shape2}; ${shape5}; ${shape3}`}
              />
            </path>
          </g>

          {/* Blob 3 Alt */}
          <g className="blob blob-3 alt">
            <path d={shape2} filter="url(#blur-3)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur3}
                repeatCount="indefinite"
                values={`${shape2}; ${shape3}; ${shape6}; ${shape4}; ${shape2}`}
              />
            </path>
          </g>

          {/* Blob 4 Alt */}
          <g className="blob blob-4 alt">
            <path d={shape4} filter="url(#blur-4)">
              <animate
                key={animKey}
                attributeName="d"
                dur={dur4}
                repeatCount="indefinite"
                values={`${shape4}; ${shape5}; ${shape2}; ${shape6}; ${shape4}`}
              />
            </path>
          </g>
        </svg>
      </div>
    </div>
  );
}