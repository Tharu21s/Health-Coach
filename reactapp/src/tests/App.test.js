import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../components/Home";
import App from "../App";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import DisplayHealthCoach from "../components/DisplayHealthCoach";
import ApplyForm from "../components/ApplyForm";

test("renders_home_component_with_title_and_description", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  expect(screen.getByText("Welcome to the Health Coach Application")).toBeInTheDocument();
  expect(screen.getByText(/Join our community of skilled health coaches and help individuals improve their health and wellness!/)).toBeInTheDocument();
});

test("home_component_renders_become_a_health_coach_button_with_link_to_apply", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  const applyButton = screen.getByText("Become a Health Coach");

  expect(applyButton).toBeInTheDocument();
  expect(applyButton).toHaveAttribute("href", "/apply");
});

test("renders_navbar_in_App_component_with_links", () => {
  render(<App />);

  const titleElement = screen.getByText("Health Coach Application");
  const homeLink = screen.getByText("Home");
  const coachDetailsLink = screen.getByText("Health Coach Details");

  expect(titleElement).toBeInTheDocument();
  expect(homeLink).toBeInTheDocument();
  expect(coachDetailsLink).toBeInTheDocument();
});

test("checks_link_destinations", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  const homeLink = screen.getByText("Home");
  const coachDetailsLink = screen.getByText("Health Coach Details");

  expect(homeLink).toHaveAttribute("href", "/");
  expect(coachDetailsLink).toHaveAttribute("href", "/getAllCoaches");
});

test("renders_footer_component_with_copyright_text", () => {
  render(<Footer />);

  const copyrightText = screen.getByText(
    /© 2023 Health Coach Application. All rights reserved./i
  );

  expect(copyrightText).toBeInTheDocument();
});

test("fetching_and_displaying_coach_applications", async () => {
  const MOCK_DATA = [
    {
      name: "John Doe",
      specialization: "Nutrition",
      certification: "Certified Health Coach",
      experience: 5,
      phoneNumber: "1234567890",
    },
    {
      name: "Jane Smith",
      specialization: "Physical Training",
      certification: "Fitness Expert",
      experience: 3,
      phoneNumber: "0987654321",
    },
  ];

  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(MOCK_DATA),
  });

  render(<DisplayHealthCoach />);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  await waitFor(() => {
    MOCK_DATA.forEach((application) => {
      expect(screen.getByText(application.name)).toBeInTheDocument();
      expect(screen.getByText(application.specialization)).toBeInTheDocument();
      expect(screen.getByText(application.certification)).toBeInTheDocument();
      expect(screen.getByText(application.experience)).toBeInTheDocument();
      expect(screen.getByText(application.phoneNumber)).toBeInTheDocument();
    });
  });

  expect(fetchMock).toHaveBeenCalledWith(
    expect.stringContaining("/getAllCoaches"),
    expect.objectContaining({
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
  );
  fetchMock.mockRestore();
});

test("submits_valid_application_form", async () => {
  render(
    <MemoryRouter>
      <ApplyForm />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Name:"), { target: { value: "John Doe" } });
  fireEvent.change(screen.getByLabelText("Specialization:"), { target: { value: "Nutrition" } });
  fireEvent.change(screen.getByLabelText("Certification:"), { target: { value: "Certified Health Coach" } });
  fireEvent.change(screen.getByLabelText("Experience (in years):"), { target: { value: "5" } });
  fireEvent.change(screen.getByLabelText("Phone Number:"), { target: { value: "1234567890" } });

  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({ ok: true });

  fireEvent.click(screen.getByText("Submit Application"));

  await waitFor(() => {
    expect(screen.getByText("Application submitted successfully!")).toBeInTheDocument();
  });

  fetchMock.mockRestore();
});

test("submits_invalid_application_form", () => {
  render(
    <MemoryRouter>
      <ApplyForm />
    </MemoryRouter>
  );

  const submitButton = screen.getByText("Submit Application");
  fireEvent.click(submitButton);

  expect(screen.getByText("Name is required")).toBeInTheDocument();
  expect(screen.getByText("Specialization is required")).toBeInTheDocument();
  expect(screen.getByText("Certification is required")).toBeInTheDocument();
  expect(screen.getByText("Experience is required")).toBeInTheDocument();
  expect(screen.getByText("Phone Number is required")).toBeInTheDocument();
});

test("checks_all_components_and_routes", () => {
  render(<App />);
  
  const homeLink = screen.getByText(/Home/i);
  fireEvent.click(homeLink);
  expect(screen.getByText("Welcome to the Health Coach Application")).toBeInTheDocument();
  
  const applyLink = screen.getByText("Become a Health Coach");
  fireEvent.click(applyLink);
  expect(screen.getByText("Apply to Become a Health Coach")).toBeInTheDocument();

  const coachDetailsLink = screen.getByText("Health Coach Details");
  fireEvent.click(coachDetailsLink);
  expect(screen.getByText("Submitted Health Coach Applications")).toBeInTheDocument();
});
