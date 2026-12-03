import React, { useState } from 'react'

function ShopOwnerRegister({ onLogin }) {
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    alert('নিবন্ধন সম্পন্ন হয়েছে!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <nav className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {step === 1 ? 'ব্যক্তিগত তথ্য' : step === 2 ? 'দোকান তথ্য' : 'অ্যাকাউন্ট সেটআপ'}
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                    পুরো নাম <span className="text-red-500">*</span>
                  </label>
                  <input id="fullName" name="fullName" type="text" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="আপনার নাম লিখুন" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    ইমেইল ঠিকানা <span className="text-red-500">*</span>
                  </label>
                  <input id="email" name="email" type="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="name@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="shopName" className="block text-sm font-medium text-gray-700">
                    দোকানের নাম <span className="text-red-500">*</span>
                  </label>
                  <input id="shopName" name="shopName" type="text" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="দোকানের নাম লিখুন" />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    ঠিকানা <span className="text-red-500">*</span>
                  </label>
                  <textarea id="address" name="address" rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="দোকানের ঠিকানা লিখুন" />
                </div>
              </div>
            )}
                    মোবাইল নম্বর <span className="text-red-500">*</span>
                  </label>
                  <input id="phone" name="phone" type="tel" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="+880 1XXXXXXXXX" />
                </div>
              </div>
            )}
        <div className="text-xl font-bold text-green-600">Poultry Farm</div>
      </nav>
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    পাসওয়ার্ড <span className="text-red-500">*</span>
                  </label>
                  <input id="password" name="password" type="password" required minLength={6} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="পাসওয়ার্ড তৈরি করুন" />
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    পাসওয়ার্ড নিশ্চিত করুন <span className="text-red-500">*</span>
                  </label>
                  <input id="confirmPassword" name="confirmPassword" type="password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="পাসওয়ার্ড আবার লিখুন" />
                </div>
              </div>
            )}

      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 font-bold ${
                s === step ? 'bg-green-600 text-white' : s < step ? 'bg-green-200 text-green-600' : 'bg-gray-200 text-gray-400'
              }`}>{s}</div>
            <div className="mt-8 flex items-center justify-between">
              {step > 1 && (
                <button type="button" onClick={() => setStep(step - 1)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-green-500">
                  আগে যান
                </button>
              )}
              {step < 3 ? (
                <button type="button" onClick={() => setStep(step + 1)} className="px-6 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500">
                  পরবর্তী
                </button>
              ) : (
                <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500">
                  নিবন্ধন সম্পূর্ণ করুন
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            ইতিমধ্যে অ্যাকাউন্ট আছে?
            <button type="button" onClick={onLogin} className="font-medium text-green-600 hover:text-green-500 underline">
              লগইন করুন
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ShopOwnerRegister
              {s < 3 && <div className="h-px w-4 mx-2 bg-gray-300" />}
              <span className={`text-xs font-medium ${step === s ? 'text-gray-900' : 'text-gray-500'}`}>
                {s === 1 ? 'ব্যক্তিগত তথ্য' : s === 2 ? 'দোকান তথ্য' : 'অ্যাকাউন্ট'}
              </span>
            </div>
          ))}
        </div>