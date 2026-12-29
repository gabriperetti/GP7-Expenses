// All the text of the English version.
const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
const nth = d => d + (d > 10 && d < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][d % 10] || 'th');
const months = k => k === 1 ? 'one month' : `${['two', 'three', 'four', 'five', 'six'][k - 2]} months`;
export const L = {
  locale: undefined, alwaysComma: false, db: 'expenses-tracker-en', prefix: 'expenses-en.', fileName: 'GP7 Expenses',
  tabs: { overview: 'Overview', expense: 'Expenses', income: 'Income' },
  cats: { groceries: 'Groceries', 'eating-out': 'Eating out', home: 'Home & bills', transport: 'Transport', health: 'Health', shopping: 'Shopping', fun: 'Fun', subscriptions: 'Subscriptions', work: 'Work', other: 'Other', salary: 'Salary', freelance: 'Side jobs', refunds: 'Refunds', gifts: 'Gifts', 'income-other': 'Other' },
  today: 'Today', yesterday: 'Yesterday', prevMonth: 'Previous month', nextMonth: 'Next month', goNow: 'Go to this month', search: 'Search', settings: 'Settings',
  done: 'Done', cancel: 'Cancel', undo: 'Undo', back: 'Back', save: 'Save', add: 'Add', later: 'Later',
  // Overview
  income: 'Income', spent: 'Expenses', spentShare: p => `${p} of income spent`, left: m => `${m} left`, over: m => `${m} over your income`,
  barLabel: 'Share of income spent',
  growth: 'On total savings', savedNow: 'Saved this month', savedThen: 'Saved that month',
  wealthBefore: 'Total before', wealthAfter: 'Total after', setWealth: 'Set your total savings',
  byCategory: 'Expenses by category', nothingSpent: m => `No expenses in ${m}.`,
  usual: 'Compared to usual', asUsual: 'As usual', usualLine: (a, b, d) => `${a} spent${d ? ` by the ${nth(d)}` : ''}, usually ${b}`, usually: (m, d) => `Usually ${m}${d ? ` by the ${nth(d)}` : ''}`,
  othersSame: k => `${n(k, 'other category', 'other categories')} as usual`, others: k => n(k, 'other category', 'other categories'), averageOf: m => `Average of ${m}`,
  // Trends
  trends: 'Trends', noTrends: 'Nothing to show yet.', pace: 'Month pace', paceLine: (by, m) => `${by ? `by ${by} · ` : ''}usual ${m}`, soFar: 'so far', wholeMonth: 'in the month', thisMonth: 'This month', forecast: 'Forecast', typical: 'Usual',
  savedOver: 'Savings over time', onAverage: 'a month on average', savedIn: (m, k) => `${m} saved in ${months(k)}`, lostIn: (m, k) => `${m} spent over your income in ${months(k)}`, inProgress: 'Month still in progress',
  // Money to get back
  toGetBack: 'To get back', backFrom: 'From', received: 'Received', totalOwed: 'Total', nobody: 'No name', ofTotal: m => `of ${m}`, gotSome: m => `${m} received`, amountGot: 'Amount received', whichIncome: 'Which income is it?', addRefund: 'Add it to Refunds', gotBack: m => `Received: ${m}`, badBack: m => `Enter an amount to get back, up to ${m}.`,
  // Projects
  projects: 'Projects', newOne: 'New', edit: 'Edit', trips: 'Trips', otherProjects: 'Other projects', trip: 'Trip', project: 'Project', kindOfProject: 'Type', noProjects: 'No projects yet.', tripName: 'Lisbon', projectName: 'NAS', planned: 'Planned amount', choose: 'Choose expenses', removeProject: 'Delete project', projectRemoved: 'Project deleted, expenses kept',
  inDays: k => k === 1 ? 'tomorrow' : `in ${k} days`, underway: 'under way', since: m => `Since ${m}`, aDay: m => `${m} a day there`, ofPlan: m => `of ${m} planned`, leftPlan: m => `${m} left`, overPlan: m => `${m} over`,
  byDay: 'Day by day', byWeek: 'Week by week', byYear: 'Year by year', before: 'Before', after: 'After', whereWent: 'Where it went', biggestFirst: 'Biggest first',
  noLimit: 'Optional', selected: k => `${k} selected`, inThis: 'Already in this project', alreadyIn: name => `Already in ${name}`, showMore: 'Show more', nothingHere: 'Nothing found.',
  // Year in review
  yourYear: y => `Your ${y}`, yearTitle: 'Your year', soFarYear: y => `${y} so far`, prevYear: 'Previous year', nextYear: 'Next year', monthsOf: k => `${k} of 12 months`, savedYear: 'Saved', earned: 'Earned', spentYear: 'Spent', byMonth: 'Month by month', best: 'Best', worst: 'Hardest', topCats: 'Top categories', mostVisited: 'Most visited', times: k => n(k, 'time', 'times'), biggest: 'Biggest expense', perDay: 'Average per day',
  // Total savings
  wealth: 'Total savings', wealthTitle: 'Starting total', wealthMonth: 'At the start of', wealthRemove: 'Remove total savings', notSet: 'Not set', wealthSaved: 'Total savings saved',
  // Entries
  kinds: {
    expense: { count: k => n(k, 'expense', 'expenses'), empty: m => `No expenses in ${m}.`, none: 'No expenses match.', new: 'New expense', edit: 'Edit expense', remove: 'Delete expense', removed: 'Expense deleted', addLabel: 'Add expense', cats: 'Expense categories', type: 'Expense' },
    income: { count: k => n(k, 'entry', 'entries'), empty: m => `No income in ${m}.`, none: 'No income matches.', new: 'New income', edit: 'Edit income', remove: 'Delete income', removed: 'Income deleted', addLabel: 'Add income', cats: 'Income categories', type: 'Income' },
  },
  amount: 'Amount', category: 'Category', note: 'Note', optional: 'Optional', date: 'Date', badAmount: a => `Enter an amount above zero, like ${a}.`, badDate: 'Choose a date.',
  saved: 'Saved', added: m => `Added ${m}`, saveFailed: "Couldn't save. Nothing was changed; please try again.", undoFailed: "Couldn't undo that.",
  // Subscriptions
  subs: 'Subscriptions', perMonth: 'Every month', perYear: 'Every year', often: 'How often', monthly: 'Monthly', yearly: 'Yearly', renewal: 'Next renewal', addSub: 'Add a subscription', newSub: 'New subscription', editSub: 'Edit subscription', stopSub: 'Stop subscription', subStopped: 'Subscription stopped', payDay: d => `On day ${d}`, startsIn: m => `from ${m}`, dayOfMonth: 'Day of the month', startMonth: 'Starting from',
  // Bank movements
  interest: 'Revolut interest', ownTransfer: 'Between your accounts', otherCoin: k => `${k} in another currency`, odd: k => `${k} to check: they don't match the balance`,
  bankTitle: 'Import movements', importN: k => k ? `Import ${k}` : 'Import', imported: k => `Imported: ${k}`, already: (name, m) => `Already there: ${name} · ${m}`, skippedBefore: 'Left out last time',
  known: k => `${k} already imported`, pending: k => `${k} not booked yet`, unreadable: k => `${k} unreadable`, nothingNew: k => k ? `Nothing new: ${k} already imported` : 'No movements in this file.',
  notBank: "This file isn't an Isybank list of movements or a Revolut statement.", bankFailed: "Couldn't import the file.",
  // Categories
  addCat: 'Add a category', newCat: 'New category', editCat: 'Edit category', name: 'Name', icon: 'Icon', catName: 'Category name', noName: 'Give it a name.', nameTaken: 'You already have a category with that name.', removeCat: 'Remove category', moveAndRemove: (what, to) => `Move ${what} to ${to} and remove`,
  // Data
  data: 'Your data', backup: 'Back up…', restore: 'Restore a backup…', currency: 'Currency',
  dataNote: (k, last) => `${n(k, 'entry', 'entries')} · ${last ? `Last backup: ${last}` : 'No backup yet'}`,
  backupNow: 'Back up', backupTitle: 'Back up your data', lastBackup: d => `Last backup: ${d}`, backupDone: 'Backup created', backupFailed: "Couldn't create the backup.",
  restored: (a, u, s) => `Restored: ${a} added, ${u} updated` + (s ? `, ${s} unreadable` : ''), restoreFailed: "Couldn't restore. Nothing was changed.", notBackup: "That file isn't a GP7 - Expenses backup.", newerBackup: 'That backup comes from a newer version of the app. Update the app first.',
  // Backup sheet
  backupSheet: 'Backup', create: 'Create', importBtn: 'Import a backup', period: 'Period', from: 'From', to: 'To', last3: 'Last 3 months', thisYear: 'This year', all: 'Everything', found: (k, inc, out) => `${n(k, 'entry', 'entries')} · Income ${inc} · Expenses ${out}`, badPeriod: 'The end date is before the start date.', emptyPeriod: 'Nothing in this period.',
  openFailed: "Your data couldn't be opened. Close the app fully and open it again. Private browsing can also cause this.",
};
