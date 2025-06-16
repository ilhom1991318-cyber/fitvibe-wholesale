import Image from "next/image";
import React from "react";

const MobileApp = () => {
  return (
    <section className="pt-[173px] pb-[154px]">
      <div className="container">
        <div className="relative flex items-center gap-7 p-[58px] pb-[65px] bg-[#f7f8f7] rounded-[18px]">
          <Image
            src="/images/mobile-app-qr.png"
            alt="QR code for link for downloading the mobile app"
            width={186}
            height={187}
          />

          <div className="max-w-[575px]">
            <h2 className="mb-5 text-[64px] leading-[1] font-bold">
              Mobile application
            </h2>
            <p className="text-[#414141] text-[21px] leading-[1.5]">
              Et ut non rhoncus enim tellus lacinia. Adipiscing ut in dolor
              volutpat. Elementum pellentesque habitasse tortor mollis.{" "}
            </p>
          </div>

          <Image
            src="/images/app-ad.png"
            alt="A hand hoding a phone which has fit-vibe app on the screen"
            width={567}
            height={465}
            className="absolute right-[62px] max-[1400px]:right-[0px] bottom-0 max-w-[567px] max-h-[465px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
