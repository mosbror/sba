<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

#[Signature('sba:set-password {username} {password}')]
#[Description('Set or rotate the password for an SBA user')]
class SbaSetPassword extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $user = User::query()->where('username', $this->argument('username'))->first();

        if (! $user) {
            $this->error('Användaren hittades inte.');

            return self::FAILURE;
        }

        $user->forceFill([
            'password' => Hash::make((string) $this->argument('password')),
        ])->save();

        $this->info('Lösenordet uppdaterades.');

        return self::SUCCESS;
    }
}
