import QrImage from './QrImage';

function Card() {
  return (
    <div className="w-80 bg-white rounded-3xl pl-4 pr-4 pt-4 pb-10 shadow-sm flex flex-col gap-6 text-center font-outfit">
      <QrImage />
      <div className="flex flex-col gap-4">
        <h1 className="font-bold text-[22px] text-2xl leading-6.5">
          Improve your front-end skills by building projects
        </h1>
        <p className="text-[15px] text-secondary leading-5">
          Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
        </p>
      </div>
    </div>
  );
}

export default Card;
