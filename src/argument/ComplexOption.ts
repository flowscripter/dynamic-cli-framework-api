import type Option from "./Option.ts";
import type { Values, ComplexValueTypeName } from "../Value.ts";

export const MAXIMUM_COMPLEX_OPTION_NESTING_DEPTH = 10;

/**
 * A container option argument for defining {@link SubCommand} nested argument hierarchies.
 */
export default interface ComplexOption extends Omit<
  Option,
  "type" | "defaultValue" | "allowableValues"
> {
  /**
   * Type of the argument value.
   */
  readonly type: ComplexValueTypeName;

  /**
   * List of child {@link Option} properties.
   *
   * Each property is validated in declaration order, including its own
   * {@link Argument.validate} function if one is defined. Property validators run before the
   * validator of this complex option. A property's `defaultValue` is used when it is absent,
   * and an absent property with `isOptional` is skipped.
   *
   * When {@link discriminator} is set, the properties it selects between (its groups) are
   * validated by the discriminator rule rather than by their own `isOptional`: the selected group
   * is required and every other group must be absent.
   */
  readonly properties: ReadonlyArray<Option | ComplexOption>;

  /**
   * Optional name of one of {@link properties} whose value selects exactly one other property
   * (a group) of this option.
   *
   * * The named property must be a simple (non-complex) option with `allowableValues`.
   * * Each allowable value must be the name of another property of this option. That property is
   *   the group selected by the value. A group may be a simple single-value option (for example
   *   a `string` or `number`) or a nested {@link ComplexOption}.
   * * The group selected by the discriminator value is required, including its own required
   *   properties when it is complex. A missing group or field is reported as
   *   {@link InvalidArgumentReason.MISSING_VALUE} naming it.
   * * Every group that is not selected must be absent. A value for one is reported as
   *   {@link InvalidArgumentReason.ILLEGAL_VALUE} naming that group.
   * * An empty `allowableValues` list is a valid declaration, for example when the values come
   *   from plugins and none are installed. Any value for the option is then reported as
   *   {@link InvalidArgumentReason.ILLEGAL_VALUE} saying it has no available values, and
   *   prompting for it asks nothing.
   * * On the command line the discriminator does not have to come first: the option's arguments
   *   may be given in any order.
   * * When prompted, the discriminator is asked first and then only the selected group.
   *
   * A declaration that breaks these rules (no property of this name, a complex property, no
   * `allowableValues`, or an allowable value with no matching property) is rejected when the
   * command is registered.
   *
   * Example:
   * ```typescript
   * {
   *   name: "shape",
   *   type: ComplexValueTypeName.COMPLEX,
   *   discriminator: "kind",
   *   properties: [
   *     { name: "kind", type: ValueTypeName.STRING, allowableValues: ["circle", "rectangle"] },
   *     { name: "circle", type: ValueTypeName.NUMBER },
   *     {
   *       name: "rectangle",
   *       type: ComplexValueTypeName.COMPLEX,
   *       properties: [
   *         { name: "width", type: ValueTypeName.NUMBER },
   *         { name: "height", type: ValueTypeName.NUMBER },
   *       ],
   *     },
   *   ],
   * }
   * ```
   */
  readonly discriminator?: string;

  /**
   * Default value for the argument if not specified.
   */
  readonly defaultValue?: Values | Array<Values>;
}
