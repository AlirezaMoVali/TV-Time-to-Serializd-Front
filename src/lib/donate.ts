import type { Locale } from "../i18n/locale";
import type { MessageKey } from "../i18n/messages";

const DARAMET_URL = "https://daramet.com/the_alireza";

const ADDRESSES = {
  btc: "bc1qth7upcmxjwt7swuyn0a557sszuyexlftl68zdn",
  usdtBep20: "0xcf653371063dD3DBe39860ae862a4A2e905b8915",
  usdcPol: "0xcf653371063dD3DBe39860ae862a4A2e905b8915",
  ton: "UQCUGU_xwLFDdROwBUR_rqOX95dwZMO_TrluFV_TA0_laR90",
} as const;

export type DonateItem =
  | { kind: "link"; labelKey: MessageKey; href: string }
  | { kind: "address"; labelKey: MessageKey; value: string };

export function donateItems(locale: Locale): DonateItem[] {
  if (locale === "fa") {
    return [
      { kind: "link", labelKey: "donate.rial", href: DARAMET_URL },
      { kind: "address", labelKey: "donate.btc", value: ADDRESSES.btc },
      { kind: "address", labelKey: "donate.usdtBep20", value: ADDRESSES.usdtBep20 },
      { kind: "address", labelKey: "donate.ton", value: ADDRESSES.ton },
    ];
  }

  return [
    { kind: "address", labelKey: "donate.btc", value: ADDRESSES.btc },
    { kind: "address", labelKey: "donate.usdtBep20", value: ADDRESSES.usdtBep20 },
    { kind: "address", labelKey: "donate.usdcPol", value: ADDRESSES.usdcPol },
    { kind: "address", labelKey: "donate.ton", value: ADDRESSES.ton },
  ];
}
