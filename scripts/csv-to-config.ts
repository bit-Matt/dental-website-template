import * as fs from "fs";
import * as path from "path";

// Define interfaces matching our templates
interface ClinicSiteConfig {
  practiceName: string;
  practiceAddress: string;
  practiceCity: string;
  practiceState: string;
  practicePostcode: string;
  practiceCountry: string;
  practicePhone: string;
  practiceWebsite: string;
  practiceEmail: string;
  categories: string[];
  practiceDescription: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    x?: string;
    linkedin?: string;
    youtube?: string;
  };
  location?: {
    lat: number;
    lng: number;
  };
}

// Simple but robust CSV line parser that handles quotes
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // remove punctuation
    .trim()
    .replace(/\s+/g, "-")        // replace spaces with hyphens
    .replace(/-+/g, "-");        // collapse multiple hyphens
}

function main() {
  const csvPath = path.resolve(
    process.cwd(),
    "documentation/scraped-data/Dental-clinic-Manila-Companies.csv"
  );
  const outputDir = path.resolve(process.cwd(), "data/clinics");

  console.log(`Reading CSV from: ${csvPath}`);
  if (!fs.existsSync(csvPath)) {
    console.error("Error: Scraped CSV data file not found!");
    process.exit(1);
  }

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const content = fs.readFileSync(csvPath, "utf-8");
  const lines = content.split(/\r?\n/).filter(Boolean);

  if (lines.length < 2) {
    console.error("Error: CSV file is empty or missing data lines.");
    process.exit(1);
  }

  const headers = parseCsvLine(lines[0]);
  console.log(`Found headers: ${headers.slice(0, 15).join(", ")}...`);

  // Map header indexes for fast lookup
  const headerIdx = (name: string) => headers.indexOf(name);
  const idxBusiness = headerIdx("Business");
  const idxStreet = headerIdx("Street");
  const idxCity = headerIdx("City");
  const idxState = headerIdx("State");
  const idxPostcode = headerIdx("Postcode");
  const idxCountry = headerIdx("Country");
  const idxPhone = headerIdx("Phone");
  const idxWebsite = headerIdx("Website");
  const idxEmail = headerIdx("Email");
  const idxCategories = headerIdx("Categories");
  const idxDescription = headerIdx("Description");
  const idxFacebook = headerIdx("Facebook");
  const idxInstagram = headerIdx("Instagram");
  const idxX = headerIdx("X");
  const idxLinkedin = headerIdx("Linkedin");
  const idxYoutube = headerIdx("Youtube");
  const idxLat = headerIdx("Lat");
  const idxLng = headerIdx("Lng");

  let processedCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]);
    if (row.length < headers.length) {
      continue;
    }

    const businessName = row[idxBusiness];
    if (!businessName) continue;

    const slug = generateSlug(businessName);

    const categories = row[idxCategories]
      ? row[idxCategories].split(",").map((c) => c.trim()).filter(Boolean)
      : [];

    const lat = parseFloat(row[idxLat]);
    const lng = parseFloat(row[idxLng]);

    const clinicConfig: ClinicSiteConfig = {
      practiceName: businessName,
      practiceAddress: row[idxStreet] || "",
      practiceCity: row[idxCity] || "Manila",
      practiceState: row[idxState] || "",
      practicePostcode: row[idxPostcode] || "",
      practiceCountry: row[idxCountry] || "Philippines",
      practicePhone: row[idxPhone] || "",
      practiceWebsite: row[idxWebsite] || "",
      practiceEmail: row[idxEmail] || "",
      categories,
      practiceDescription: row[idxDescription] || "",
      socialLinks: {
        facebook: row[idxFacebook] || undefined,
        instagram: row[idxInstagram] || undefined,
        x: row[idxX] || undefined,
        linkedin: row[idxLinkedin] || undefined,
        youtube: row[idxYoutube] || undefined,
      },
      location: (!isNaN(lat) && !isNaN(lng)) ? { lat, lng } : undefined,
    };

    const outputPath = path.join(outputDir, `${slug}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(clinicConfig, null, 2), "utf-8");
    processedCount++;
  }

  console.log(`Successfully processed ${processedCount} dental clinics to JSON config files at: ${outputDir}`);
}

main();
