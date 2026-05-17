export default function Footer() {
  return (
    <footer className="border-t border-[#1e2a3e] py-8 px-6 text-center bg-[#080b12]">
      <p className="text-[#5c6a7e] text-sm">
        Designed &amp; built by{" "}
        <span className="text-[#8b95a8]">Wethu Mhlanga</span>
        <span className="mx-2 text-[#1e2a3e]">·</span>
        <a
          href="https://github.com/wmhlanga-code"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#3366ff] hover:text-[#5c85ff] transition-colors"
        >
          View source
        </a>
      </p>
    </footer>
  );
}
