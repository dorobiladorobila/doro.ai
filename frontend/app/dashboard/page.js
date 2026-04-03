'use client';

import Link from 'next/link';
import styles from './dashboard.module.css';

export default function Dashboard() {
  // Mock data
  const userData = {
    name: 'Demo User',
    email: 'user@example.com',
    plan: 'free',
    credits: 10,
    totalRequests: 5,
    joinDate: '2024-01-15',
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Dashboard</h1>
          <Link href="/" className={styles.backLink}>
            Back to App
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.grid}>
          {/* User Info Card */}
          <div className={styles.card}>
            <h2>Profile</h2>
            <div className={styles.userInfo}>
              <p>
                <strong>Name:</strong> {userData.name}
              </p>
              <p>
                <strong>Email:</strong> {userData.email}
              </p>
              <p>
                <strong>Member Since:</strong> {userData.joinDate}
              </p>
            </div>
          </div>

          {/* Credits Card */}
          <div className={styles.card}>
            <h2>Credits</h2>
            <div className={styles.creditsInfo}>
              <div className={styles.creditValue}>{userData.credits}</div>
              <p className={styles.creditsLabel}>Credits Remaining</p>
              <button className={styles.upgradeBtn}>Upgrade to Premium</button>
            </div>
          </div>

          {/* Plan Card */}
          <div className={styles.card}>
            <h2>Current Plan</h2>
            <div className={styles.planInfo}>
              <p className={styles.planName}>
                {userData.plan === 'free' ? 'Free Plan' : 'Premium Plan'}
              </p>
              <p className={styles.planDescription}>
                {userData.plan === 'free'
                  ? '10 credits per month'
                  : '500 credits per month + priority support'}
              </p>
              {userData.plan === 'free' && (
                <button className={styles.upgradeBtn}>Upgrade Now</button>
              )}
            </div>
          </div>

          {/* Usage Card */}
          <div className={styles.card}>
            <h2>Usage</h2>
            <div className={styles.usageInfo}>
              <p>
                <strong>Total Requests:</strong> {userData.totalRequests}
              </p>
              <p>
                <strong>This Month:</strong> {userData.totalRequests}
              </p>
              <p>
                <strong>Average Credits/Request:</strong> 1
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <section className={styles.pricingSection}>
          <h2>Pricing Plans</h2>
          <div className={styles.pricingGrid}>
            <div className={styles.pricingCard}>
              <h3>Free</h3>
              <p className={styles.price}>$0</p>
              <ul className={styles.features}>
                <li>✓ 10 credits/month</li>
                <li>✓ Basic support</li>
                <li>✓ Community access</li>
                <li>✗ Priority support</li>
              </ul>
              <button className={styles.pricingBtn} disabled>
                Current Plan
              </button>
            </div>

            <div className={`${styles.pricingCard} ${styles.featured}`}>
              <div className={styles.badge}>Popular</div>
              <h3>Premium</h3>
              <p className={styles.price}>$9.99</p>
              <ul className={styles.features}>
                <li>✓ 500 credits/month</li>
                <li>✓ Priority support</li>
                <li>✓ Community access</li>
                <li>✓ Advanced features</li>
              </ul>
              <button className={styles.pricingBtn}>Upgrade Now</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
