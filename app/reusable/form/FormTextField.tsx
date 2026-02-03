import * as React from "react";
import { InputAdornment, TextField } from "@mui/material";

export type FormTextFieldProps = Omit<
  React.ComponentProps<typeof TextField>,
  "variant" | "value" | "onChange"
> & {
  /** Controlled value */
  value: string;
  /** Controlled change */
  onChange: (value: string) => void;
  /** Material variant (defaults to outlined) */
  variant?: "outlined" | "filled" | "standard";
  /** Convenience: renders helper text in error style when provided */
  errorText?: React.ReactNode;
  /** Convenience adornment nodes */
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
};

/**
 * Reusable Material Design form input.
 * - Controlled by value/onChange
 * - Handles error + helper text consistently
 * - Supports start/end adornments
 */
export function FormTextField(props: FormTextFieldProps) {
  const {
    value,
    onChange,
    variant = "outlined",
    errorText,
    helperText,
    error,
    fullWidth = true,
    startAdornment,
    endAdornment,
    InputProps,
    ...rest
  } = props;

  const showError = Boolean(error || errorText);
  const mergedHelperText = errorText ?? helperText;

  return (
    <TextField
      {...rest}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      variant={variant}
      fullWidth={fullWidth}
      error={showError}
      helperText={mergedHelperText}
      InputProps={{
        ...InputProps,
        startAdornment:
          startAdornment != null ? (
            <InputAdornment position="start">{startAdornment}</InputAdornment>
          ) : (
            InputProps?.startAdornment
          ),
        endAdornment:
          endAdornment != null ? (
            <InputAdornment position="end">{endAdornment}</InputAdornment>
          ) : (
            InputProps?.endAdornment
          ),
      }}
    />
  );
}

