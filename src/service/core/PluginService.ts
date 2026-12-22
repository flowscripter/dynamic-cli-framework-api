import type {
  VersionedPluginDescriptor,
  SearchQuery,
} from "@flowscripter/dynamic-plugin-framework";

/**
 * Service ID for {@link PluginService}.
 *
 * Pass to {@link Context.getServiceById} to retrieve the active {@link PluginService} instance.
 */
export const PLUGIN_SERVICE_ID =
  "@flowscripter/dynamic-cli-framework/plugin-service";

/**
 * Service providing plugin lifecycle management for a CLI with dynamic plugin support.
 *
 * Exposes search, availability-check, install, uninstall, list, update and refresh operations backed by a
 * `MarketplacePluginManager` (see dynamic-plugin-framework). Provided by
 * `DefaultPluginServiceProvider` when plugin support is enabled via
 * `DynamicPluginRuntimeCLI` (see dynamic-cli-framework).
 *
 * After {@link install}, call {@link refresh} to make the new plugin's commands and service
 * providers active in the running CLI. After an upgrade or {@link uninstall}, the CLI must be
 * restarted for the change to take effect.
 */
export default interface PluginService {
  /**
   * Search the remote marketplace for plugins matching the given query.
   *
   * @param query criteria to filter results by.
   * @returns an async iterable of matching {@link VersionedPluginDescriptor} entries.
   */
  search(
    query: Readonly<SearchQuery>,
  ): AsyncIterable<Readonly<VersionedPluginDescriptor>>;

  /**
   * Check whether a plugin, optionally at a specific version, is available from the remote
   * marketplace, without installing it.
   *
   * @param pluginId the package identifier of the plugin to check (e.g. `@scope/my-plugin`).
   * @param version an optional specific version to check for; if omitted, checks whether the
   * plugin is available at any version.
   * @returns `true` if the plugin (and version, if specified) is available, `false` otherwise.
   */
  checkAvailable(pluginId: string, version?: string): Promise<boolean>;

  /**
   * Install a plugin from the remote marketplace into the local plugin store.
   *
   * @param descriptor the plugin to install, as returned by {@link search}.
   */
  install(descriptor: Readonly<VersionedPluginDescriptor>): Promise<void>;

  /**
   * Remove a previously installed plugin from the local plugin store.
   *
   * @param pluginId the package identifier of the plugin to remove (e.g. `@scope/my-plugin`).
   */
  uninstall(pluginId: string): Promise<void>;

  /**
   * List all plugins currently installed in the local plugin store.
   *
   * @returns an async iterable of {@link VersionedPluginDescriptor} entries for each installed plugin.
   */
  listInstalled(): AsyncIterable<Readonly<VersionedPluginDescriptor>>;

  /**
   * Check each installed plugin for a newer version available on the remote marketplace.
   *
   * @returns an async iterable of objects pairing the installed plugin descriptor with the
   * latest available version string for plugins that have an update available.
   */
  checkForUpdates(): AsyncIterable<{
    descriptor: Readonly<VersionedPluginDescriptor>;
    availableVersion: string;
  }>;

  /**
   * Rescan the local plugin store and register the command and service provider extensions of
   * newly installed plugins.
   *
   * The rescan only adds: extensions that are already registered are left alone. An upgraded or
   * removed plugin takes effect after the CLI restarts.
   *
   * @throws an error naming each plugin whose new extensions failed to import or register. The
   * extensions of the other plugins are registered before the error is thrown.
   */
  refresh(): Promise<void>;
}
