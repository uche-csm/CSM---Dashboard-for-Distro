export type Tier = 'Enterprise' | 'Growth' | 'Starter';
export type HealthStatus = 'Healthy' | 'Needs Attention' | 'At-Risk';

export interface Customer {
  id: string;
  name: string;
  tier: Tier;
  healthStatus: HealthStatus;
  csm: string;
  lastActivity: string;
  npsScore: number | null;
  mrr: number;
  renewalDate: string;
  churnRiskReason: string | null;
  engagementScore: number; // 0-100
  keyChampion: {
    name: string;
    role: string;
    email: string;
  };
  productUsage: {
    activeUsers: number;
    totalLicenses: number;
    featuresAdopted: number; // out of 10
  };
}

const csms = ['Uchechukwu Onuoma', 'Chidinma Okafor', 'Oluwaseun Adebayo', 'Amina Mohammed', 'Emeka Nwachukwu'];
const churnReasons = ['Low Engagement', 'Poor Implementation', 'Executive Sponsor Left', 'Feature Gap', 'Pricing Concern'];
const firstNames = ['Sarah', 'John', 'Michael', 'Emma', 'David', 'James', 'Olivia', 'William', 'Sophia', 'Isabella'];
const lastNames = ['Connor', 'Doe', 'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
const roles = ['VP of Sales', 'CTO', 'Director of IT', 'Product Manager', 'Head of Ops', 'CEO', 'Marketing Lead'];

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomDate = (start: Date, end: Date) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();

export const generateMockData = (): Customer[] => {
  const data: Customer[] = [];
  for (let i = 1; i <= 100; i++) {
    const tier = i <= 15 ? 'Enterprise' : i <= 45 ? 'Growth' : 'Starter';
    const healthStatusProb = Math.random();
    let healthStatus: HealthStatus = 'Healthy';
    let churnRiskReason = null;
    let npsScore = null;
    let engagementScore = randomInt(50, 100);

    if (healthStatusProb > 0.85) {
      healthStatus = 'At-Risk';
      churnRiskReason = randomItem(churnReasons);
      engagementScore = randomInt(10, 40);
      npsScore = randomInt(0, 5);
    } else if (healthStatusProb > 0.6) {
      healthStatus = 'Needs Attention';
      engagementScore = randomInt(30, 70);
      npsScore = randomInt(5, 7);
    } else {
      engagementScore = randomInt(70, 100);
      npsScore = randomInt(8, 10);
    }

    if (Math.random() > 0.8) npsScore = null; // 20% didn't answer NPS

    const fName = randomItem(firstNames);
    const lName = randomItem(lastNames);
    const totalLicenses = tier === 'Enterprise' ? randomInt(100, 500) : tier === 'Growth' ? randomInt(20, 99) : randomInt(5, 19);
    const activeUsers = randomInt(Math.floor(totalLicenses * (engagementScore / 100) * 0.5), totalLicenses);

    data.push({
      id: `CUST-${i.toString().padStart(4, '0')}`,
      name: `Company ${i}`,
      tier,
      healthStatus,
      csm: randomItem(csms),
      lastActivity: randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date()),
      npsScore,
      mrr: tier === 'Enterprise' ? randomInt(5000, 20000) : tier === 'Growth' ? randomInt(1000, 4999) : randomInt(100, 999),
      renewalDate: randomDate(new Date(), new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)),
      churnRiskReason,
      engagementScore,
      keyChampion: {
        name: `${fName} ${lName}`,
        role: randomItem(roles),
        email: `${fName.toLowerCase()}.${lName.toLowerCase()}@company${i}.com`
      },
      productUsage: {
        totalLicenses,
        activeUsers,
        featuresAdopted: randomInt(1, 10)
      }
    });
  }
  return data;
};

export const MOCK_CUSTOMERS = generateMockData();
