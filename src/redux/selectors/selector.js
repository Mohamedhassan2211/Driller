import { LOCALIZATION_NAMESPACE } from "../../constants/constants";
import { selectorsRegistry } from '@penta-b/ma-lib';

/**
 * Redux selectors for driller plugin
 * All selectors use selectorsRegistry from @penta-b/ma-lib
 */

/**
 * Get plugin settings from store
 * @returns {Object} Plugin settings including layer configurations
 */
export const getSettings = () => selectorsRegistry.select("selectPluginSettings", LOCALIZATION_NAMESPACE);

/**
 * Get map projection from store
 * @returns {Object} Map projection object with code and definition
 */
export const getProjection = () => selectorsRegistry.select("selectMapProjection");