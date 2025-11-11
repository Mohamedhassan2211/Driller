
import "@babel/polyfill";
import DrillerResult from "./components/DrillerResult/DrillerResult.component";
import DrillerTrigger from "./components/DrillerTrigger/DrillerTrigger.component";
import defaultLocalization from "./messages";
import { LOCALIZATION_NAMESPACE } from "./constants/constants";

DrillerTrigger.Title = LOCALIZATION_NAMESPACE + ":title";
DrillerTrigger.Icon = LOCALIZATION_NAMESPACE + ":icon";

const components = {
  DrillerResult,
  DrillerTrigger,
};


const localization = {
  namespace: LOCALIZATION_NAMESPACE,
  defaultLocalization,
};

export { components, localization};
