import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-management',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="admin-management">
      <!-- Tabs -->
      <div class="tabs">
        <button [class.active]="activeTab === 'admins'" (click)="activeTab = 'admins'">
          <span class="material-icons">manage_accounts</span> Tài khoản Admin
        </button>
        <button [class.active]="activeTab === 'roles'" (click)="activeTab = 'roles'">
          <span class="material-icons">security</span> Vai trò (Role)
        </button>
      </div>

      <!-- ===== ADMINS TAB ===== -->
      @if (activeTab === 'admins') {
        <div class="tab-panel">
          <div class="panel-header">
            <h3>Danh sách tài khoản Admin</h3>
            <button class="btn btn-primary" (click)="openAddAdminModal()">
              <span class="material-icons">add</span> Thêm Admin
            </button>
          </div>

          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Trạng thái</th>
                  <th>Đăng nhập cuối</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                @if (loadingAdmins()) {
                  <tr><td colspan="7" class="loading-cell">Đang tải...</td></tr>
                } @else if (admins().length === 0) {
                  <tr><td colspan="7" class="empty-cell">
                    <span class="material-icons">manage_accounts</span>
                    <p>Chưa có tài khoản admin</p>
                  </td></tr>
                } @else {
                  @for (admin of admins(); track admin.id) {
                    <tr>
                      <td>#{{ admin.id }}</td>
                      <td>
                        <div class="admin-name-cell">
                          <div class="avatar-sm">{{ getInitials(admin.fullName) }}</div>
                          <span>{{ admin.fullName }}</span>
                        </div>
                      </td>
                      <td>{{ admin.email }}</td>
                      <td>
                        <span class="role-badge">{{ admin.role?.name || 'Admin' }}</span>
                      </td>
                      <td>
                        <span class="status-badge" [class.active]="admin.isActive" [class.inactive]="!admin.isActive">
                          {{ admin.isActive ? 'Hoạt động' : 'Bị khóa' }}
                        </span>
                      </td>
                      <td>{{ admin.lastLoginAt ? formatDate(admin.lastLoginAt) : 'Chưa đăng nhập' }}</td>
                      <td>
                        <div class="actions">
                          <button class="action-btn edit" title="Sửa" (click)="openEditAdminModal(admin)">
                            <span class="material-icons">edit</span>
                          </button>
                          <button class="action-btn delete" title="Xóa" (click)="deleteAdmin(admin.id)">
                            <span class="material-icons">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  }
                }
              </tbody>
            </table>
          </div>
        </div>
      }

      <!-- ===== ROLES TAB ===== -->
      @if (activeTab === 'roles') {
        <div class="tab-panel">
          <div class="panel-header">
            <h3>Danh sách vai trò</h3>
            <button class="btn btn-primary" (click)="openAddRoleModal()">
              <span class="material-icons">add</span> Thêm vai trò
            </button>
          </div>

          <div class="roles-grid">
            @if (loadingRoles()) {
              <div class="loading-state">Đang tải...</div>
            } @else if (roles().length === 0) {
              <div class="empty-state">
                <span class="material-icons">security</span>
                <p>Chưa có vai trò nào</p>
              </div>
            } @else {
              @for (role of roles(); track role.id) {
                <div class="role-card">
                  <div class="role-header">
                    <div class="role-icon">
                      <span class="material-icons">shield</span>
                    </div>
                    <div class="role-info">
                      <h4>{{ role.name }}</h4>
                      <p>{{ role.description || 'Không có mô tả' }}</p>
                    </div>
                  </div>
                  <div class="role-actions">
                    <button class="btn btn-secondary btn-sm" (click)="openEditRoleModal(role)">
                      <span class="material-icons">edit</span> Sửa
                    </button>
                    <button class="btn btn-danger btn-sm" (click)="deleteRole(role.id)">
                      <span class="material-icons">delete</span> Xóa
                    </button>
                  </div>
                </div>
              }
            }
          </div>
        </div>
      }

      <!-- ===== Admin Modal ===== -->
      @if (showAdminModal) {
        <div class="modal-overlay" (click)="closeAdminModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ isEditAdminMode ? 'Sửa Admin' : 'Thêm Admin mới' }}</h2>
              <button class="close-btn" (click)="closeAdminModal()"><span class="material-icons">close</span></button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Họ và tên *</label>
                <input type="text" class="form-control" [(ngModel)]="editAdmin.fullName">
              </div>
              <div class="form-group">
                <label class="form-label">Email *</label>
                <input type="email" class="form-control" [(ngModel)]="editAdmin.email">
              </div>
              @if (!isEditAdminMode) {
                <div class="form-group">
                  <label class="form-label">Mật khẩu *</label>
                  <input type="password" class="form-control" [(ngModel)]="editAdmin.password">
                </div>
              }
              <div class="form-group">
                <label class="form-label">Vai trò</label>
                <select class="form-control" [(ngModel)]="editAdmin.roleId">
                  <option [value]="null">Không có role</option>
                  @for (role of roles(); track role.id) {
                    <option [value]="role.id">{{ role.name }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeAdminModal()">Hủy</button>
              <button class="btn btn-primary" (click)="saveAdmin()" [disabled]="saving">
                {{ saving ? 'Đang lưu...' : (isEditAdminMode ? 'Cập nhật' : 'Thêm Admin') }}
              </button>
            </div>
          </div>
        </div>
      }

      <!-- ===== Role Modal ===== -->
      @if (showRoleModal) {
        <div class="modal-overlay" (click)="closeRoleModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ isEditRoleMode ? 'Sửa vai trò' : 'Thêm vai trò mới' }}</h2>
              <button class="close-btn" (click)="closeRoleModal()"><span class="material-icons">close</span></button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Tên vai trò *</label>
                <input type="text" class="form-control" [(ngModel)]="editRole.name" placeholder="VD: Editor, Viewer">
              </div>
              <div class="form-group">
                <label class="form-label">Mô tả</label>
                <textarea class="form-control" [(ngModel)]="editRole.description" rows="3"></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" (click)="closeRoleModal()">Hủy</button>
              <button class="btn btn-primary" (click)="saveRole()" [disabled]="saving">
                {{ saving ? 'Đang lưu...' : (isEditRoleMode ? 'Cập nhật' : 'Thêm vai trò') }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .tabs {
      display: flex;
      gap: 4px;
      background: white;
      padding: 6px;
      border-radius: 12px;
      margin-bottom: 28px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
      width: fit-content;
    }

    .tabs button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border: none;
      background: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      transition: all 0.2s;
    }

    .tabs button .material-icons { font-size: 18px; }

    .tabs button.active {
      background: var(--primary);
      color: white;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
    }

    .tab-panel {}

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .panel-header h3 { font-size: 20px; font-weight: 700; margin: 0; }

    .table-container {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td {
      padding: 14px 16px; text-align: left;
      border-bottom: 1px solid var(--border-color);
    }
    .data-table th {
      background: #f8fafc; font-weight: 600;
      font-size: 12px; color: var(--text-secondary); text-transform: uppercase;
    }
    .data-table tbody tr:hover { background: #f8fafc; }

    .admin-name-cell {
      display: flex; align-items: center; gap: 10px;
    }

    .avatar-sm {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: white; display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; flex-shrink: 0;
    }

    .role-badge {
      background: #dbeafe; color: var(--primary);
      padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }

    .status-badge {
      padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    .status-badge.active { background: #dcfce7; color: #16a34a; }
    .status-badge.inactive { background: #fee2e2; color: var(--danger); }

    .actions { display: flex; gap: 6px; }
    .action-btn {
      width: 34px; height: 34px; border: none; border-radius: 8px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
    }
    .action-btn .material-icons { font-size: 16px; }
    .action-btn.edit { background: #dbeafe; color: var(--primary); }
    .action-btn.delete { background: #fee2e2; color: var(--danger); }

    .loading-cell, .empty-cell {
      text-align: center; padding: 60px !important; color: var(--text-secondary);
    }
    .empty-cell .material-icons { font-size: 48px; display: block; margin-bottom: 12px; color: var(--text-light); }
    .empty-cell p { margin: 0; }

    .roles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .role-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .role-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 20px;
    }

    .role-icon {
      width: 48px; height: 48px; border-radius: 12px;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      display: flex; align-items: center; justify-content: center;
      color: white; flex-shrink: 0;
    }

    .role-info h4 { font-size: 16px; font-weight: 700; margin: 0 0 6px; }
    .role-info p { font-size: 13px; color: var(--text-secondary); margin: 0; }

    .role-actions { display: flex; gap: 10px; }

    .loading-state, .empty-state {
      text-align: center; padding: 60px; color: var(--text-secondary);
    }
    .empty-state .material-icons { font-size: 48px; display: block; margin-bottom: 12px; }

    /* Modal */
    .modal-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.5);
      display: flex; align-items: center; justify-content: center; z-index: 1000;
    }
    .modal {
      background: white; border-radius: 16px; width: 100%; max-width: 480px;
    }
    .modal-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 24px; border-bottom: 1px solid var(--border-color);
    }
    .modal-header h2 { font-size: 18px; margin: 0; }
    .close-btn { background: none; border: none; cursor: pointer; color: var(--text-secondary); }
    .modal-body { padding: 24px; }
    .modal-footer {
      display: flex; justify-content: flex-end; gap: 12px;
      padding: 20px 24px; border-top: 1px solid var(--border-color);
    }

    .btn-danger {
      background: var(--danger);
      color: white;
      border: none;
    }
  `]
})
export class AdminManagementComponent implements OnInit {
  private readonly apiUrl = `${environment.apiUrl}/admin`;

  admins = signal<any[]>([]);
  roles = signal<any[]>([]);
  loadingAdmins = signal(true);
  loadingRoles = signal(true);

  activeTab = 'admins';
  showAdminModal = false;
  isEditAdminMode = false;
  editingAdminId: number | null = null;
  editAdmin: any = {};

  showRoleModal = false;
  isEditRoleMode = false;
  editingRoleId: number | null = null;
  editRole: any = {};
  saving = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAdmins();
    this.loadRoles();
  }

  loadAdmins(): void {
    this.loadingAdmins.set(true);
    this.http.get<any[]>(`${this.apiUrl}/users`).subscribe({
      next: (data) => { this.admins.set(data); this.loadingAdmins.set(false); },
      error: () => this.loadingAdmins.set(false),
    });
  }

  loadRoles(): void {
    this.loadingRoles.set(true);
    this.http.get<any[]>(`${this.apiUrl}/roles`).subscribe({
      next: (data) => { this.roles.set(data); this.loadingRoles.set(false); },
      error: () => this.loadingRoles.set(false),
    });
  }

  openAddAdminModal(): void {
    this.isEditAdminMode = false;
    this.editingAdminId = null;
    this.editAdmin = { fullName: '', email: '', password: '', roleId: null };
    this.showAdminModal = true;
  }

  openEditAdminModal(admin: any): void {
    this.isEditAdminMode = true;
    this.editingAdminId = admin.id;
    this.editAdmin = { fullName: admin.fullName, email: admin.email, roleId: admin.roleId };
    this.showAdminModal = true;
  }

  closeAdminModal(): void {
    this.showAdminModal = false;
    this.editAdmin = {};
  }

  saveAdmin(): void {
    if (!this.editAdmin.fullName || !this.editAdmin.email) {
      alert('Vui lòng nhập đầy đủ thông tin');
      return;
    }
    this.saving = true;
    const req = this.isEditAdminMode
      ? this.http.patch(`${this.apiUrl}/users/${this.editingAdminId}`, this.editAdmin)
      : this.http.post(`${this.apiUrl}/users`, this.editAdmin);

    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeAdminModal();
        this.loadAdmins();
        alert(this.isEditAdminMode ? 'Cập nhật thành công!' : 'Thêm admin thành công!');
      },
      error: () => { this.saving = false; alert('Đã có lỗi xảy ra'); },
    });
  }

  deleteAdmin(id: number): void {
    if (confirm('Xóa tài khoản admin này?')) {
      this.http.delete(`${this.apiUrl}/users/${id}`).subscribe({
        next: () => this.loadAdmins(),
        error: () => alert('Không thể xóa'),
      });
    }
  }

  openAddRoleModal(): void {
    this.isEditRoleMode = false;
    this.editingRoleId = null;
    this.editRole = { name: '', description: '' };
    this.showRoleModal = true;
  }

  openEditRoleModal(role: any): void {
    this.isEditRoleMode = true;
    this.editingRoleId = role.id;
    this.editRole = { name: role.name, description: role.description };
    this.showRoleModal = true;
  }

  closeRoleModal(): void {
    this.showRoleModal = false;
    this.editRole = {};
  }

  saveRole(): void {
    if (!this.editRole.name) { alert('Vui lòng nhập tên vai trò'); return; }
    this.saving = true;
    const req = this.isEditRoleMode
      ? this.http.patch(`${this.apiUrl}/roles/${this.editingRoleId}`, this.editRole)
      : this.http.post(`${this.apiUrl}/roles`, this.editRole);

    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeRoleModal();
        this.loadRoles();
        alert(this.isEditRoleMode ? 'Cập nhật thành công!' : 'Thêm vai trò thành công!');
      },
      error: () => { this.saving = false; alert('Đã có lỗi xảy ra'); },
    });
  }

  deleteRole(id: number): void {
    if (confirm('Xóa vai trò này?')) {
      this.http.delete(`${this.apiUrl}/roles/${id}`).subscribe({
        next: () => this.loadRoles(),
        error: () => alert('Không thể xóa vai trò'),
      });
    }
  }

  getInitials(name: string): string {
    return (name || 'A').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  formatDate(date: any): string {
    return new Date(date).toLocaleDateString('vi-VN');
  }
}
