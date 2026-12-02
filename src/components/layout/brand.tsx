"use client";

import Link from "next/link";

import { useBranding } from "@/components/layout/branding-provider";
import { cn } from "@/lib/cn";

type BrandProps = {
  className?: string;
  compact?: boolean;
  href?: string;
  labelClassName?: string;
};

export function Brand({
  className = "",
  compact = false,
  href = "/",
  labelClassName = "",
}: BrandProps) {
  const { logoUrl, productName } = useBranding();

  // An install's own logo stands in for the mark and the name. The link
  // still carries the name, for people who cannot see the picture.
  if (logoUrl) {
    return (
      <Link
        aria-label={productName}
        className={cn("inline-flex min-w-0 items-center", className)}
        href={href}
      >
        <BrandLogo compact={compact} src={logoUrl} />
      </Link>
    );
  }

  return (
    <Link
      aria-label={productName}
      className={cn(
        "inline-flex min-w-0 items-center gap-2.5 text-(--fg)",
        className,
      )}
      href={href}
    >
      <BrandMark />
      {!compact ? (
        <span
          className={cn(
            "max-w-[52vw] truncate text-[1.125rem] font-extrabold tracking-[-0.02em] sm:max-w-[22rem] sm:text-[1.1875rem]",
            labelClassName,
          )}
        >
          {productName}
        </span>
      ) : null}
    </Link>
  );
}

/** The install's own logo, kept to the height of the header. */
export function BrandLogo({
  className = "",
  compact = false,
  src,
}: {
  className?: string;
  compact?: boolean;
  src: string;
}) {
  return (
    // Served by this site at an address that changes with the image:
    // next/image would only add a second copy to keep in step.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt=""
      className={cn(
        "block h-8 w-auto object-contain object-left",
        compact ? "max-w-10" : "max-w-[44vw] sm:max-w-44",
        className,
      )}
      decoding="async"
      src={src}
    />
  );
}

/** The Vasilkoff lotus mark. Decorative: the link carries the name. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-[0.5625rem] border border-(--border) bg-(--paper) p-1",
        className,
      )}
    >
      <svg
        fill="none"
        className="size-full"
        viewBox="848 0 336 336"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          clipRule="evenodd"
          d="M979.737 154.345C1018.58 111.45 1049.39 106.157 1076.69 111.681C1077.38 130.478 1060.28 174.636 1024.06 194.971C1088.29 219.585 1114.17 124.013 1129.32 55.856C1075.45 63.7669 1025.92 77.8752 998.091 106.863C987.403 117.994 980.344 139.001 979.737 154.345Z"
          fill="#7F2316"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M922.031 139.412C917.335 106.003 922.867 73.1023 946.584 57.5075C956.003 73.538 963.516 106.477 959.227 146.828C988.32 121.521 981.914 51.6835 953.27 0C931.954 29.5264 912.992 56.3906 909.382 95.9117C907.979 111.276 911.301 128.427 922.031 139.412Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M1039.27 221.107C1066.42 212.578 1102.38 227.636 1127.22 239.578C1116.22 254.834 1084.84 266.877 1043.77 260.688C1088.54 295.046 1135.68 263.628 1183.85 234.149C1148.09 213.901 1075.67 185.777 1039.27 221.107Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M1036.52 274.064C1055.42 278.422 1066.97 292.698 1073.13 309.52C1061.41 314.687 1032.66 307.238 1010.67 289.429C1025.11 325.064 1063.65 322.873 1102.12 322.179C1088.1 297.944 1089.8 283.721 1036.52 274.064Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M909.348 146.865C905.741 128.629 891.687 115.455 874.795 106.813C868.999 116.755 875.321 144.642 892.517 168.094C856.793 148.507 860.745 113.256 863.166 77.7959C887.275 94.9936 901.865 95.9089 909.348 146.865Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M996.458 289.554C997.934 299.33 1001.3 306.763 991.367 315.727C980.794 308.217 960.598 305.176 955.806 277.284C949.324 297.595 966.131 318.424 997.425 335.124C1003.9 322.715 1030.76 318.4 996.458 289.554Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M894.089 188.417C884.41 186.39 877.176 182.582 867.673 192.108C874.582 203.182 876.495 223.712 904.078 230.081C883.437 235.496 863.575 217.403 848.642 184.93C861.393 179.084 867.197 152.245 894.089 188.417Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M943.401 271.355C935.773 277.645 919.101 277.11 913.566 271.3C907.478 264.362 903.908 256.612 910.267 238.947C891.433 236.511 896.866 272.013 894.956 285.135C908.929 284.315 948.283 289.134 943.401 271.355Z"
          fill="#9A9493"
          fillRule="evenodd"
        />
      </svg>
    </span>
  );
}
