import { connect } from "react-redux";
import { withLocalize } from "@penta-b/ma-lib";
import {
  Box,
  Select,
  Portal,
} from "@penta-b/chakra-ui";
import { LOCALIZATION_NAMESPACE } from "../../constants/constants";
import { useDriller } from "../../hooks/useDriller";
import { useDrillerLayersData } from "../../hooks/useDrillerLayersData";

const DrillerResult = ({ t }) => {
  const { layers, handleDropdownChange, selectedValues } = useDriller();
  const layersData = useDrillerLayersData(layers, selectedValues);

  return (
    <Box p={4}>
      {layersData.map(({ layer, alias, collection, value }) => {

        return (
          <Select.Root
            key={layer.id}
            collection={collection}
            value={value}
            onValueChange={(val) =>
              handleDropdownChange(layer, { value: val.value[0] })
            }
            size="md"
            width="full"
            zIndex="full"
          >
            <Select.HiddenSelect />
            <Select.Label>{alias}</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder={`${t("choose")} ${alias}`} />
              </Select.Trigger>
            </Select.Control>
            <Portal>
              <Select.Positioner zIndex="full">
                <Select.Content>
                  {collection.items.map((item) => (
                    <Select.Item item={item} key={`${item.id}-${item.value}`}>
                      {item.label} <Select.ItemIndicator />
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
          </Select.Root>
        );
      })}
    </Box>
  );
};


export default withLocalize(
  connect(null)(DrillerResult),
  LOCALIZATION_NAMESPACE
);
