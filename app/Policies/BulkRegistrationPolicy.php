<?php

declare(strict_types=1);

namespace App\Policies;

use Illuminate\Foundation\Auth\User as AuthUser;
use App\Models\BulkRegistration;
use Illuminate\Auth\Access\HandlesAuthorization;

class BulkRegistrationPolicy
{
    use HandlesAuthorization;
    
    public function viewAny(AuthUser $authUser): bool
    {
        return $authUser->can('ViewAny:BulkRegistration');
    }

    public function view(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('View:BulkRegistration');
    }

    public function create(AuthUser $authUser): bool
    {
        return $authUser->can('Create:BulkRegistration');
    }

    public function update(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('Update:BulkRegistration');
    }

    public function delete(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('Delete:BulkRegistration');
    }

    public function restore(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('Restore:BulkRegistration');
    }

    public function forceDelete(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('ForceDelete:BulkRegistration');
    }

    public function forceDeleteAny(AuthUser $authUser): bool
    {
        return $authUser->can('ForceDeleteAny:BulkRegistration');
    }

    public function restoreAny(AuthUser $authUser): bool
    {
        return $authUser->can('RestoreAny:BulkRegistration');
    }

    public function replicate(AuthUser $authUser, BulkRegistration $bulkRegistration): bool
    {
        return $authUser->can('Replicate:BulkRegistration');
    }

    public function reorder(AuthUser $authUser): bool
    {
        return $authUser->can('Reorder:BulkRegistration');
    }

}