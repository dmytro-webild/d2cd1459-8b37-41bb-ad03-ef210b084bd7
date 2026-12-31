import type { ReactNode } from "react";
import SmartLink from "@/components/kit/SmartLink";

export type ShopItem = {
  id?: string;
  name: string;
  price: string;
  compareAtPrice?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  soldOut?: boolean;
  href?: string;
  onClick?: () => void;
};

type ShopActionProps = {
  item: ShopItem;
  buy?: boolean;
  label?: string;
  className?: string;
  children: ReactNode;
};

const ShopAction = ({ item, buy = false, label, className, children }: ShopActionProps) => {
  const extra = buy ? {} : { tabIndex: -1 };
  if (buy && item.soldOut)
    return (
      <button type="button" disabled aria-label={label} className={className}>
        {children}
      </button>
    );
  if (item.onClick)
    return (
      <button type="button" onClick={item.onClick} aria-label={label} className={className} {...extra}>
        {children}
      </button>
    );
  if (item.href)
    return (
      <SmartLink href={item.href} aria-label={label} className={className} {...extra}>
        {children}
      </SmartLink>
    );
  return buy ? null : <div className={className}>{children}</div>;
};

export default ShopAction;
