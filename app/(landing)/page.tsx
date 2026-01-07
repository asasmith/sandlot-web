import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="bg-surface-dark flex justify-between items-center px-4">
            <h1 className="uppercase text-white">
                welcome to <span className="text-sandlot-orange">sandlot</span>
            </h1>
            <div>
                <Link href="/sign-in" className="uppercase mr-4">
                    sign in
                </Link>
                <Link href="/sign-up" className="uppercase">
                    sign up
                </Link>
            </div>
        </div>
    );
}
