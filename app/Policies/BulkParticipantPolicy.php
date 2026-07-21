<?php

declare(strict_types=1);

namespace App\Policies;

use Illuminate\Foundation\Auth\User as AuthUser;
use App\Models\BulkParticipant;
use Illuminate\Auth\Access\HandlesAuthorization;

class BulkParticipantPolicy
{
    use HandlesAuthorization;
    
    public function viewAny(AuthUser $authUser): bool
    {
        return $authUser->can('ViewAny:BulkParticipant');
    }

    public function view(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('View:BulkParticipant');
    }

    public function create(AuthUser $authUser): bool
    {
        return $authUser->can('Create:BulkParticipant');
    }

    public function update(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('Update:BulkParticipant');
    }

    public function delete(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('Delete:BulkParticipant');
    }

    public function restore(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('Restore:BulkParticipant');
    }

    public function forceDelete(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('ForceDelete:BulkParticipant');
    }

    public function forceDeleteAny(AuthUser $authUser): bool
    {
        return $authUser->can('ForceDeleteAny:BulkParticipant');
    }

    public function restoreAny(AuthUser $authUser): bool
    {
        return $authUser->can('RestoreAny:BulkParticipant');
    }

    public function replicate(AuthUser $authUser, BulkParticipant $bulkParticipant): bool
    {
        return $authUser->can('Replicate:BulkParticipant');
    }

    public function reorder(AuthUser $authUser): bool
    {
        return $authUser->can('Reorder:BulkParticipant');
    }

}