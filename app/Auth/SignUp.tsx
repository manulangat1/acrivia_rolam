import * as React from "react";
import { Container, Stack, Typography, Button } from "@mui/material";
import { Email, Lock, Person } from "@mui/icons-material";
import { FormTextField } from "../reusable/form";
import { Link, useNavigate } from "react-router";
import MuiLink from "@mui/material/Link";

const SignUp = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const firstNameError =
    submitted && !firstName.trim() ? "First name is required." : undefined;
  const lastNameError =
    submitted && !lastName.trim() ? "Last name is required." : undefined;
  const emailError =
    submitted && !email.trim() ? "Email is required." : undefined;
  const passwordError =
    submitted && password.length < 8
      ? "Password must be at least 8 characters."
      : undefined;

  return (
    <Container
      className="app-container"
      maxWidth="sm"
      sx={{ py: { xs: 4, sm: 8 } }}
    >
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={700}>
          Create your account
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Sign up to start using Jobzy.
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <FormTextField
            label="First name"
            name="firstName"
            value={firstName}
            onChange={setFirstName}
            errorText={firstNameError}
            startAdornment={<Person fontSize="small" />}
          />
          <FormTextField
            label="Last name"
            name="lastName"
            value={lastName}
            onChange={setLastName}
            errorText={lastNameError}
            startAdornment={<Person fontSize="small" />}
          />
        </Stack>

        <FormTextField
          label="Email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          errorText={emailError}
          startAdornment={<Email fontSize="small" />}
        />

        <FormTextField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          errorText={passwordError}
          startAdornment={<Lock fontSize="small" />}
        />

        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Button
            variant="outlined"
            onClick={() => {
              setFirstName("");
              setLastName("");
              setEmail("");
              setPassword("");
              setSubmitted(false);
            }}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Reset
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setSubmitted(true);
              const nextFirstNameError = !firstName.trim();
              const nextLastNameError = !lastName.trim();
              const nextEmailError = !email.trim();
              const nextPasswordError = password.length < 8;
              if (
                nextFirstNameError ||
                nextLastNameError ||
                nextEmailError ||
                nextPasswordError
              )
                return;

              // Demo auth: set cookie for route protection.
              document.cookie =
                "jobzy_auth=1; Path=/; SameSite=Lax; Max-Age=604800";
              navigate("/");
            }}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Sign up
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          Already have an account?{" "}
          <MuiLink component={Link} to="/auth/sign-in" underline="hover">
            Sign in
          </MuiLink>
        </Typography>
      </Stack>
    </Container>
  );
};

export default SignUp;
