import { forwardRef, useRef, useState, useImperativeHandle } from "react";
import { createPortal } from "react-dom";

const ActivityModal = forwardRef(function ActivityModalFunction(
  { activity, closeModal },
  ref
) {
  const [index, setIndex] = useState(0);
  const dialog = useRef();

  const images = activity?.images?.length
    ? activity?.images
    : [activity?.mainImageUrl];

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
      close() {
        dialog.current.close();
      },
    };
  });

  return createPortal(
    <dialog className="modal" ref={dialog}>
      <h2 className="title">Activity Details</h2>
      <div className="modal-body">
        <div className="carousel">
          <img
            src={images[index]}
            alt={`${activity?.title} image ${index + 1}`}
          />
          <span>
            <button
              onClick={() => setIndex((i) => Math.max(i - 1, 0))}
              disabled={index === 0}
            >
              Prev
            </button>
            <button
              onClick={() =>
                setIndex((i) => Math.min(i + 1, images.length - 1))
              }
              disabled={index === images.length - 1}
            >
              Next
            </button>
          </span>
        </div>
        <div className="modal-content">
          <h3>{activity?.title}</h3>
          <p>{activity?.description || activity?.shortDescription}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          closeModal();
        }}
      >
        Close
      </button>
    </dialog>,
    document.getElementById("modal")
  );
});

export default ActivityModal;
