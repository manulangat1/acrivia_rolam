import * as React from "react";
import { Container, Stack, Typography, Button } from "@mui/material";
import { Email, Lock } from "@mui/icons-material";
import { FormTextField } from "../reusable/form";
import { Link, useNavigate } from "react-router";
import MuiLink from "@mui/material/Link";

const Home = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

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
          Sign in
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter your credentials to continue to Jobzy.
        </Typography>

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
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          errorText={passwordError}
          startAdornment={<Lock fontSize="small" />}
        />

        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Button
            variant="outlined"
            onClick={() => {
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
              const nextEmailError = !email.trim();
              const nextPasswordError = password.length < 8;
              if (nextEmailError || nextPasswordError) return;

              // Demo auth: set cookie for route protection.
              document.cookie =
                "jobzy_auth=1; Path=/; SameSite=Lax; Max-Age=604800";
              navigate("/");
            }}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Sign in
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          Don&apos;t have an account?{" "}
          <MuiLink component={Link} to="/auth/sign-up" underline="hover">
            Sign up
          </MuiLink>
        </Typography>
      </Stack>
    </Container>
  );
};

export default Home;
