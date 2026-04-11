import { useState } from 'react';
import Input from './Ui/Input';
import Button from './Ui/Button';
import UserAdd from './Ui/UserAdd';

export default function CreateAccount() {
  const [inputData, setInputData] = useState('');
  const [accounts, setAccounts] = useState([]);

  const getInput = (e) => {
    setInputData(e.target.value);
  };

  const handleCreateAccount = () => {
    if (inputData.trim() === "") return;

    const newAccount = {
      id: Date.now(),
      userName: inputData
    };

    setAccounts([newAccount,...accounts]);
    setInputData('');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-100/50 p-4">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md">
        <div className="mb-8 text-left">
          <h2 className="text-3xl font-bold text-gray-700">Create Account</h2>
          <p className="text-[10px] font-bold text-gray-400 tracking-widest mt-1 uppercase">NEW LEDGER ENTRY</p>
        </div>

        <div className="space-y-8">
          <Input 
            onChange={getInput} 
            value={inputData} 
            label="ACCOUNT NAME" 
            placeholder="e.g. Office Petty Cash" 
          />
          
          <div>
            <label className='text-xs text-gray-400 font-bold'>CATEGORY</label>
            <div className='w-full flex gap-3 mt-2'>
              <Button>SAVINGS</Button>
              <Button>DAILY EXPENSE</Button>
            </div>
          </div>

          <Button onClick={handleCreateAccount}>CREATE ACCOUNT</Button>
        </div>

        <div className="mt-8">
          {accounts.map((account) => (
            <UserAdd key={account.id} name={account.userName} />
          ))}
        </div>
      </div>
    </div>
  );
}