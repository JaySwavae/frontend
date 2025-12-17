'use client';

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Loader2, Target, Banknote, Users } from 'lucide-react';

interface ImpactData {
  operations: string;
  capital_requirements: string;
  customer_onboarding: string;
}

interface ImpactModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  data: ImpactData | null;
  title: string;
}

export default function ImpactModal({ isOpen, onClose, isLoading, data, title }: ImpactModalProps) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-8 text-left align-middle shadow-2xl transition-all dark:bg-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title
                    as="h3"
                    className="text-xl font-bold leading-6 text-slate-900 dark:text-white"
                  >
                    AI Impact Analysis
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500 transition-colors dark:hover:bg-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-2">
                  <p className="text-sm text-slate-500 mb-6 dark:text-slate-400">
                    Analysing regulation: <span className="font-medium text-slate-700 dark:text-slate-300">{title}</span>
                  </p>

                  {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 animate-pulse">
                        Consulting regulatory intelligence models...
                      </p>
                    </div>
                  ) : data ? (
                    <div className="space-y-6">
                      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 dark:bg-blue-900/20 dark:border-blue-800">
                        <h4 className="flex items-center text-base font-bold text-blue-900 mb-2 dark:text-blue-100">
                          <Target className="w-5 h-5 mr-2" />
                          Operations
                        </h4>
                        <p className="text-sm text-blue-800 leading-relaxed dark:text-blue-200">
                          {data.operations}
                        </p>
                      </div>

                      <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800">
                        <h4 className="flex items-center text-base font-bold text-emerald-900 mb-2 dark:text-emerald-100">
                          <Banknote className="w-5 h-5 mr-2" />
                          Capital Requirements
                        </h4>
                        <p className="text-sm text-emerald-800 leading-relaxed dark:text-emerald-200">
                          {data.capital_requirements}
                        </p>
                      </div>

                      <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 dark:bg-purple-900/20 dark:border-purple-800">
                        <h4 className="flex items-center text-base font-bold text-purple-900 mb-2 dark:text-purple-100">
                          <Users className="w-5 h-5 mr-2" />
                          Customer Onboarding
                        </h4>
                        <p className="text-sm text-purple-800 leading-relaxed dark:text-purple-200">
                          {data.customer_onboarding}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      Failed to load analysis.
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-lg border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={onClose}
                  >
                    Done
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
