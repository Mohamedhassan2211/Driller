import { useEffect, useRef } from "react";
import { connect } from "react-redux";
import {
  withLocalize,
  actionsRegistry,
  systemAddNotification,
} from "@penta-b/ma-lib";
import { LOCALIZATION_NAMESPACE } from "../../constants/constants";

/**
 * DrillerTrigger Component
 * Controls the visibility of the DrillerResult component
 * @param {Object} props - Component props
 * @param {Function} props.t - Translation function
 * @param {boolean} props.isActive - Whether the driller is active
 * @param {Function} props.showDrillerResult - Function to show driller result
 * @param {Function} props.removeDrillerResult - Function to remove driller result
 * @returns {null} This component doesn't render anything
 */
const DrillerTriggerComponent = (props) => {
  const {
    t,
    isActive,
    showDrillerResult,
    removeDrillerResult,
  } = props;

  const idRef = useRef(null);
  useEffect(() => {
    if (isActive) {

      showDrillerResult(
        {
          title: t("title"),
          icon: t("icon"),
        },
        (id) => (idRef.current = id)
      );
  } else {
    removeDrillerResult(idRef.current);
    idRef.current = null;
  }
}, [isActive]);

return null;
};


const mapDispatchToProps = (dispatch) => {
  return {
    showDrillerResult: (props, onAdd, onRemove) =>
      dispatch(
        actionsRegistry.getActionCreator(
          "showComponent",
          LOCALIZATION_NAMESPACE,
          "DrillerResult",
          props,
          onAdd,
          onRemove
        )
      ),
    removeDrillerResult: (id) =>
      dispatch(actionsRegistry.getActionCreator("removeComponent", id)),
    addNotification: (msg, type) => dispatch(systemAddNotification(msg, type)),
  };
};

export default withLocalize(
  connect(null, mapDispatchToProps)(DrillerTriggerComponent),
  LOCALIZATION_NAMESPACE
);
