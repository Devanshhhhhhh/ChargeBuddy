import { useEffect, useState } from 'react';
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { supabase, Transaction } from '../../lib/supabase';

export default function Wallet() {
  const { profile, fetchProfile } = useAuthStore();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [amount, setAmount] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (profile) {
      fetchTransactions();
    }
  }, [profile]);

  const fetchTransactions = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !amount || parseFloat(amount) <= 0) return;

    setProcessing(true);

    try {
      const addAmount = parseFloat(amount);

      const { error: transactionError } = await supabase
        .from('transactions')
        .insert([
          {
            user_id: profile.id,
            amount: addAmount,
            type: 'credit',
            category: 'wallet_topup',
            description: `Wallet top-up of $${addAmount.toFixed(2)}`,
          },
        ]);

      if (transactionError) throw transactionError;

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ wallet_balance: profile.wallet_balance + addAmount })
        .eq('id', profile.id);

      if (updateError) throw updateError;

      await fetchProfile();
      await fetchTransactions();
      setAmount('');
      setShowAddFunds(false);
    } catch (error) {
      console.error('Error adding funds:', error);
      alert('Failed to add funds. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Wallet</h1>
        <p className="text-text/70">Manage your funds and view transactions</p>
      </div>

      <div className="bg-surface rounded-xl p-8 border border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-text/70 text-sm mb-2">Available Balance</div>
            <div className="text-4xl font-bold text-text">${profile.wallet_balance.toFixed(2)}</div>
          </div>
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            <WalletIcon className="w-8 h-8 text-primary" />
          </div>
        </div>

        <button
          onClick={() => setShowAddFunds(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Funds</span>
        </button>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <h2 className="text-xl font-bold text-text mb-4">Transaction History</h2>

        {loading ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-text/70">Loading transactions...</p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-text/70">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-primary/10"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'credit'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-red-500/20 text-red-500'
                    }`}
                  >
                    {transaction.type === 'credit' ? (
                      <ArrowDownRight className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-text">{transaction.description}</div>
                    <div className="text-sm text-text/70">
                      {new Date(transaction.created_at).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div
                  className={`font-semibold ${
                    transaction.type === 'credit' ? 'text-primary' : 'text-red-500'
                  }`}
                >
                  {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddFunds && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full border border-primary/20">
            <h3 className="text-2xl font-bold text-text mb-6">Add Funds</h3>

            <form onSubmit={handleAddFunds}>
              <div className="mb-6">
                <label htmlFor="amount" className="block text-sm font-medium text-text mb-2">
                  Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text/70">$</span>
                  <input
                    type="number"
                    id="amount"
                    required
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddFunds(false)}
                  className="flex-1 py-3 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="flex-1 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Add Funds'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
