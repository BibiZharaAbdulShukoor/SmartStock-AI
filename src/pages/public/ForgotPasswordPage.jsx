
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import bridalImage from "../../assets/images/bridal-forgot-password.jpg";

import {
    Mail,
    Send,
    ArrowRight,
    ArrowLeft,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();

    // Form States
    const [email, setEmail] = useState("");

    const [message, setMessage] = useState({
        type: "",
        text: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [requestSaved, setRequestSaved] = useState(false);

    // Email Validation
    const validateEmail = (value) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
    };

    // Handle Form Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setMessage({ type: "", text: "" });
        setRequestSaved(false);

        // Check Empty Email
        if (!email.trim()) {
            setMessage({
                type: "error",
                text: "Please enter your email address.",
            });
            return;
        }

        // Validate Email
        if (!validateEmail(email)) {
            setMessage({
                type: "error",
                text: "Please enter a valid email address.",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            // Create Reset Request
            const resetRequest = {
                email: email.trim().toLowerCase(),
                requestedAt: new Date().toISOString(),
                status: "pending",
            };

            // Save Request
            localStorage.setItem(
                "passwordResetRequest",
                JSON.stringify(resetRequest)
            );

            // Verify Saved Request
            const savedRequest = JSON.parse(
                localStorage.getItem("passwordResetRequest")
            );

            if (
                savedRequest &&
                savedRequest.email === resetRequest.email &&
                savedRequest.status === "pending"
            ) {
                setRequestSaved(true);

                setMessage({
                    type: "success",
                    text: "Your password reset request has been saved successfully.",
                });
            } else {
                throw new Error("Request could not be verified.");
            }
        } catch (error) {
            setMessage({
                type: "error",
                text: "Something went wrong. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Continue to Reset Password
    const handleContinue = () => {
        try {
            const savedRequest = JSON.parse(
                localStorage.getItem("passwordResetRequest")
            );

            if (
                savedRequest &&
                savedRequest.email &&
                savedRequest.status === "pending"
            ) {
                navigate("/reset-password");
            } else {
                setMessage({
                    type: "error",
                    text: "Please submit your email first.",
                });
            }
        } catch (error) {
            setMessage({
                type: "error",
                text: "Unable to read your reset request.",
            });
        }
    };

    return (
        <main className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden overflow-y-auto bg-[var(--background)] px-3 py-4 sm:px-5 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-6 lg:py-3">

            {/* Main Forgot Password Card */}
            <div className="mx-auto grid min-h-[620px] w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-[24px] bg-[var(--surface)] shadow-[0_8px_30px_rgba(75,45,25,0.14)] sm:rounded-[30px] lg:h-[min(700px,calc(100dvh-24px))] lg:min-h-0 lg:grid-cols-2 lg:rounded-[36px]">

                {/* LEFT PANEL - FORGOT PASSWORD FORM */}
                <section className="grid min-h-full grid-rows-[1fr_auto_1fr] bg-[var(--surface)] px-5 py-6 sm:px-8 lg:min-h-0 lg:overflow-hidden lg:px-9 lg:py-6 xl:px-11">

                    {/* Top Spacing */}
                    <div className="hidden lg:block" />

                    {/* FORM CONTENT */}
                    <div className="flex w-full max-w-[400px] flex-col items-center justify-self-center gap-3">

                        {/* Logo and Heading Section */}
                        <div className="flex w-full flex-col items-center text-center">

                            {/* Logo */}
                            <img
                                src={logo}
                                alt="SmartStock AI Logo"
                                className="mb-2 h-[75px] w-[180px] object-contain"
                            />

                            {/* Heading */}
                            <h1 className="font-serif text-[29px] font-semibold leading-tight tracking-wide sm:text-[33px]">
                                <span className="text-[var(--primary)]">
                                    Forgot Your
                                </span>

                                <br />

                                <span className="text-[var(--heading)]">
                                    Password?
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="mt-2 text-sm leading-relaxed tracking-wide text-[var(--text-secondary)]">
                                Enter your email address to continue
                                <br className="hidden sm:block" />
                                with password recovery.
                            </p>
                        </div>

                        {/* Forgot Password Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="flex w-full flex-col gap-2.5"
                        >

                            {/* Email Input */}
                            <div
                                style={{
                                    position: "relative",
                                    width: "100%",
                                }}
                            >
                                <Mail
                                    size={22}
                                    strokeWidth={1.7}
                                    style={{
                                        position: "absolute",
                                        left: "20px",
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        color: "var(--text-secondary)",
                                        pointerEvents: "none",
                                    }}
                                />

                                <input
                                    type="email"
                                    inputMode="email"
                                    autoComplete="email"
                                    dir="ltr"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setMessage({
                                            type: "",
                                            text: "",
                                        });
                                        setRequestSaved(false);
                                    }}
                                    placeholder="Email Address"
                                    style={{
                                        width: "100%",
                                        height: "50px",
                                        paddingLeft: "58px",
                                        paddingRight: "20px",
                                        border: "1px solid var(--border)",
                                        borderRadius: "15px",
                                        background: "transparent",
                                        color: "var(--heading)",
                                        fontSize: "14px",
                                        textAlign: "left",
                                        outline: "none",
                                        transition: "all 0.3s ease",
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor =
                                            "var(--primary)";
                                        e.target.style.boxShadow =
                                            "0 0 0 2px rgba(197, 150, 61, 0.1)";
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor =
                                            "var(--border)";
                                        e.target.style.boxShadow = "none";
                                    }}
                                />
                            </div>

                            {/* Validation Messages */}
                            {message.text && (
                                <div
                                    role="alert"
                                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs ${
                                        message.type === "success"
                                            ? "border-green-200 bg-green-50 text-green-700"
                                            : "border-red-200 bg-red-50 text-red-600"
                                    }`}
                                >
                                    {message.type === "success" ? (
                                        <CheckCircle2
                                            size={17}
                                            className="shrink-0"
                                        />
                                    ) : (
                                        <AlertCircle
                                            size={17}
                                            className="shrink-0"
                                        />
                                    )}

                                    <span>{message.text}</span>
                                </div>
                            )}

                            {/* Send Reset Link Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group flex h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-wide text-white shadow-[0_5px_15px_rgba(197,150,61,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[0_8px_20px_rgba(197,150,61,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span>
                                    {isSubmitting
                                        ? "Processing..."
                                        : "Send Reset Link"}
                                </span>

                                {!isSubmitting && (
                                    <Send
                                        size={18}
                                        strokeWidth={1.8}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                )}
                            </button>

                            {/* Continue Button */}
                            {requestSaved && (
                                <button
                                    type="button"
                                    onClick={handleContinue}
                                    className="group flex h-[44px] w-full items-center justify-center gap-3 rounded-full border border-[var(--primary)] text-[13px] font-medium text-[var(--primary-hover)] transition duration-300 hover:bg-[var(--light-beige)]"
                                >
                                    <span>
                                        Continue to Reset Password
                                    </span>

                                    <ArrowRight
                                        size={17}
                                        strokeWidth={1.8}
                                    />
                                </button>
                            )}
                        </form>

                        {/* Back to Login */}
                        <Link
                            to="/login"
                            className="flex h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
                        >
                            <ArrowLeft size={17} />
                            Back to Login
                        </Link>
                    </div>

                    {/* Footer */}
                    <div
                        className="row-start-3 self-end"
                        style={{
                            width: "100%",
                            marginTop: "18px",
                            textAlign: "center",
                            flexShrink: 0,
                            transform: "translate(-12px, -36px)",
                        }}
                    >
                        <p
                            style={{
                                color: "var(--text-secondary)",
                                fontSize: "10px",
                                letterSpacing: "0.4px",
                            }}
                        >
                            © 2026 SmartStock AI. All rights reserved.
                        </p>
                    </div>
                </section>

                {/* RIGHT PANEL - BRIDAL IMAGE */}
                <section className="relative hidden h-full min-h-0 overflow-hidden lg:block">

                    {/* Bridal Image */}
                    <img
                        src={bridalImage}
                        alt="Elegant bride wearing a champagne gold bridal gown"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#292521]/65 via-transparent to-transparent" />

                    {/* Golden Soft Blend */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#D6B36A]/75 via-[#D6B36A]/40 to-transparent" />

                    {/* Elegant Soft Transition */}
                    <div
                        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10"
                        style={{
                            background:
                                "linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0.65) 25%, rgba(255,255,255,0.18) 65%, transparent 100%)",
                        }}
                    />

                    {/* Image Text */}
                    <div className="absolute bottom-[7%] left-[6%] right-[6%] z-10 text-center">

                        <h3 className="font-serif text-2xl font-semibold italic tracking-wide text-[var(--primary)] xl:text-3xl">
                            Elegance Meets Intelligence
                        </h3>

                        <div className="mx-auto my-4 flex max-w-[230px] items-center gap-3">
                            <div className="h-px flex-1 bg-[#E8D5A8]" />

                            <span className="text-lg text-[#E8D5A8]">
                                ✦
                            </span>

                            <div className="h-px flex-1 bg-[#E8D5A8]" />
                        </div>

                        <p className="mx-auto max-w-[350px] text-xs leading-6 text-white sm:text-sm">
                            A smarter way to manage your
                            <br />
                            bridal and evening wear collection.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
